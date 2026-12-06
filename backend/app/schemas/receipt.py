from pydantic import BaseModel, Field, field_validator
from typing import Optional, Any

class ReceiptExtraction(BaseModel):
    merchant: str = Field(description="Nombre de la tienda o proveedor")
    date: str = Field(description="Fecha en formato DD/MM/YYYY")
    ruc: Optional[str] = Field(default=None, description="RUC del proveedor")
    document_number: Optional[str] = Field(default=None, description="Número de boleta o factura")
    category: str = Field(description="Categoría sugerida del gasto")
    description: str = Field(description="Lista de productos comprados y sus precios")
    total_amount: float = Field(description="Monto total a pagar")

    @field_validator('description', mode='before')
    @classmethod
    def convert_list_to_string(cls, v: Any) -> str:
        if isinstance(v, list):
            return "\n".join([str(item) for item in v])
        return str(v)

    @field_validator('total_amount', mode='before')
    @classmethod
    def clean_amount(cls, v: Any) -> float:
        if isinstance(v, str):
            clean = v.replace('S/', '').replace('$', '').replace(',', '').strip()
            try:
                return float(clean)
            except ValueError:
                return 0.0
        return v