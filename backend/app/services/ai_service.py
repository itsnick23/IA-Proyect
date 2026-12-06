import os
import json
import base64
from io import BytesIO
from PIL import Image
from openai import OpenAI
from dotenv import load_dotenv

# Cargar variables de entorno
base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
load_dotenv(os.path.join(base_dir, ".env"))

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
)

# Lista de modelos gratuitos con visión
VISION_MODELS = [
    "nvidia/nemotron-3.5-super-vl:free",
    "google/gemma-4-31b-it:free",
    "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free",
]

async def extract_receipt_data(image_bytes: bytes) -> dict:
    # 1. Procesar la imagen
    image = Image.open(BytesIO(image_bytes))
    if image.mode in ('RGBA', 'P'):
        image = image.convert('RGB')
    
    max_size = 1024
    if max(image.size) > max_size:
        image.thumbnail((max_size, max_size))
    
    buffer = BytesIO()
    image.save(buffer, format="JPEG", quality=85)
    base64_image = base64.b64encode(buffer.getvalue()).decode('utf-8')

    # 2. El prompt maestro
    prompt = """
    Eres un experto en contabilidad y lectura de documentos peruanos. Analiza la imagen de este comprobante y extrae la información en formato JSON estricto.

    Reglas ESTRICTAS:
    1. Fecha: Conviértela siempre a formato DD/MM/YYYY (Día/Mes/Año).
    2. Monto Total: Busca palabras clave como "Total", "Total a pagar", "Importe total", "Total con IGV", "Monto total", "Neto a pagar". NO uses el monto de "Efectivo", "Vuelto" o "Cambio". Si el cliente pagó con 100 y le devolvieron 30, el total es 70.
    3. Boleta Electrónica: Busca el texto "BOLETA ELECTRONICA" o "FACTURA" y extrae el número que le sigue (ej. B624-0035487).
    4. Descripción: NO resumas. Escribe una lista de los productos comprados con sus precios individuales. IMPORTANTE: Devuélvelo como un solo string, separando cada producto con un salto de línea (\\n).
    5. Categoría: Sugiere una categoría lógica (Ej. Suministros, Alimentación, Transporte, Software, Otros).
    6. Si un dato no está visible, devuelve exactamente el texto "No encontrado".

    Devuelve SOLO el objeto JSON, sin markdown ni explicaciones. El JSON debe tener este orden:
    {
        "merchant": "Nombre de la tienda",
        "date": "DD/MM/YYYY",
        "ruc": "Número de RUC",
        "document_number": "Número de boleta",
        "category": "Categoría sugerida",
        "description": "Producto 1: precio\\nProducto 2: precio",
        "total_amount": 0.00
    }
    """

    # 3. Intentar con cada modelo
    last_error = None
    for model_name in VISION_MODELS:
        try:
            print(f"Intentando con modelo: {model_name}")
            
            response = client.chat.completions.create(
                model=model_name,
                messages=[
                    {
                        "role": "user",
                        "content": [
                            {"type": "text", "text": prompt},
                            {
                                "type": "image_url",
                                "image_url": {
                                    "url": f"data:image/jpeg;base64,{base64_image}"
                                },
                            },
                        ],
                    }
                ],
                max_tokens=3000,
            )
            
            content = response.choices[0].message.content
            
            if content is None:
                raise ValueError("El modelo devolvió una respuesta vacía (None)")

            content = content.strip()
            
            # Limpiar posible markdown
            if content.startswith("```json"):
                content = content[7:]
            if content.startswith("```"):
                content = content[3:]
            if content.endswith("```"):
                content = content[:-3]
            content = content.strip()
            
            # Intentar parsear el JSON
            try:
                data = json.loads(content)
                
                # --- VALIDACIÓN Y LIMPIEZA ---
                # Si la descripción es una lista, la convertimos a string
                if isinstance(data.get('description'), list):
                    data['description'] = "\n".join([str(item) for item in data['description']])
                
                # Si el monto total es un string con símbolos, lo limpiamos
                if isinstance(data.get('total_amount'), str):
                    clean_amount = data['total_amount'].replace('S/', '').replace('$', '').replace(',', '').strip()
                    try:
                        data['total_amount'] = float(clean_amount)
                    except ValueError:
                        data['total_amount'] = 0.0
                
                print(f"Respuesta recibida de: {model_name}")
                return data
            except json.JSONDecodeError as e:
                raise ValueError(f"JSON inválido: {e}")
            
        except Exception as e:
            print(f"Modelo {model_name} falló: {e}")
            last_error = e
            continue
    
    print(f"Todos los modelos fallaron. Último error: {last_error}")
    return None