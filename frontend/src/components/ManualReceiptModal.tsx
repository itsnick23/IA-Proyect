import { useState, useEffect } from 'react'
import { themes } from '../config'

interface ManualData {
  merchant: string;
  date: string;
  ruc: string;
  document_number: string;
  category: string;
  description: string;
  total_amount: string; // Usamos string para manejar el input vacío
}

interface ManualReceiptModalProps {
  imagePreview: string | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ManualData, imagePreview: string) => void;
  colors: typeof themes['corporate']['light'];
}

export default function ManualReceiptModal({ imagePreview, isOpen, onClose, onSave, colors }: ManualReceiptModalProps) {
  const [formData, setFormData] = useState<ManualData>({
    merchant: '',
    date: '',
    ruc: '',
    document_number: '',
    category: '',
    description: '',
    total_amount: ''
  })

  // Resetear el formulario cada vez que se abre
  useEffect(() => {
    if (isOpen) {
      setFormData({
        merchant: '',
        date: '',
        ruc: '',
        document_number: '',
        category: '',
        description: '',
        total_amount: ''
      })
    }
  }, [isOpen])

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if (!formData.merchant || !formData.total_amount) {
      alert("Por favor completa al menos el nombre de la tienda y el monto total.")
      return
    }
    if (imagePreview) {
      onSave(formData, imagePreview)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-6 overflow-y-auto">
      <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="w-full max-w-5xl rounded-xl shadow-2xl border p-10 flex flex-col gap-8 my-auto">
        
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold" style={{ color: colors.textMain }}>Registro manual de comprobante</h2>
            <p className="text-base" style={{ color: colors.textMuted }}>Ingresa los datos de la boleta manualmente</p>
          </div>
          <button onClick={onClose} style={{ color: colors.textMuted }} className="hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Imagen de referencia */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="flex-1 rounded-xl overflow-hidden border flex items-center justify-center min-h-[400px] max-h-[550px]">
              {imagePreview ? (
                <img src={imagePreview} alt="Boleta" className="w-full h-full object-contain" />
              ) : (
                <span className="material-symbols-outlined text-6xl" style={{ color: colors.textMuted }}>image</span>
              )}
            </div>
          </div>

          {/* Formulario manual */}
          <div className="md:col-span-7 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <div className="sm:col-span-2 flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Tienda / Proveedor</label>
                <input name="merchant" value={formData.merchant} onChange={handleChange} type="text" placeholder="Ej. DollarCity" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Fecha</label>
                <input name="date" value={formData.date} onChange={handleChange} type="text" placeholder="DD/MM/YYYY" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base font-mono focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>RUC</label>
                <input name="ruc" value={formData.ruc} onChange={handleChange} type="text" placeholder="Ej. 20605109343" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base font-mono focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Boleta Electrónica</label>
                <input name="document_number" value={formData.document_number} onChange={handleChange} type="text" placeholder="Ej. BOY1-5833979" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base font-mono focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Categoría</label>
                <select name="category" value={formData.category} onChange={handleChange} style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base focus:outline-none focus:border-blue-500">
                  <option value="">Selecciona una categoría</option>
                  <option value="Suministros">Suministros</option>
                  <option value="Alimentación">Alimentación</option>
                  <option value="Transporte">Transporte</option>
                  <option value="Hospedaje">Hospedaje</option>
                  <option value="Software">Software</option>
                  <option value="Otros">Otros</option>
                </select>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Descripción</label>
                <textarea 
                  name="description" 
                  value={formData.description} 
                  onChange={handleChange} 
                  rows={6} 
                  placeholder="Detalla los productos o servicios adquiridos..."
                  style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} 
                  className="w-full px-4 py-3 rounded-lg border text-base resize-y focus:outline-none focus:border-blue-500" 
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Monto Total (S/)</label>
                <input name="total_amount" value={formData.total_amount} onChange={handleChange} type="number" step="0.01" placeholder="0.00" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.primary }} className="w-full px-4 py-3 rounded-lg border text-xl font-mono font-bold focus:outline-none focus:border-blue-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-4 pt-6 border-t" style={{ borderColor: colors.border }}>
          <button onClick={onClose} style={{ color: colors.textMuted }} className="px-6 py-3 rounded-full text-base font-medium hover:bg-black/5 transition-colors">
            Descartar
          </button>
          <button 
            onClick={handleSubmit}
            style={{ backgroundColor: colors.primary, color: colors.primaryText }} 
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-base font-medium hover:opacity-90 transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-xl">check_circle</span>
            Guardar Comprobante
          </button>
        </div>
      </div>
    </div>
  )
}