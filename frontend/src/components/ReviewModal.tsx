import { useState, useEffect } from 'react'
import { themes } from '../config'

interface ReceiptData {
  merchant: string;
  date: string;
  ruc: string;
  document_number: string;
  category: string;
  description: string;
  total_amount: number;
}

interface ReviewModalProps {
  data: ReceiptData | null;
  imagePreview: string | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (editedData: ReceiptData, imagePreview: string) => void;
  colors: typeof themes['corporate']['light'];
}

export default function ReviewModal({ data, imagePreview, isOpen, onClose, onSave, colors }: ReviewModalProps) {
  const [formData, setFormData] = useState<ReceiptData | null>(null)

  useEffect(() => {
    if (data) setFormData({ ...data })
  }, [data])

  if (!isOpen || !formData) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-6 overflow-y-auto">
      {/* Aumentamos el ancho máximo (max-w-5xl en lugar de max-w-4xl) y los padding */}
      <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="w-full max-w-5xl rounded-xl shadow-2xl border p-10 flex flex-col gap-8 my-auto">
        
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold" style={{ color: colors.textMain }}>Revisión de comprobante</h2>
            <p className="text-base" style={{ color: colors.textMuted }}>Verifica los datos detectados y ajusta cualquier error</p>
          </div>
          <button onClick={onClose} style={{ color: colors.textMuted }} className="hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Imagen de la boleta */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="flex-1 rounded-xl overflow-hidden border flex items-center justify-center min-h-[400px] max-h-[550px]">
              {imagePreview ? (
                <img src={imagePreview} alt="Boleta" className="w-full h-full object-contain" />
              ) : (
                <span className="material-symbols-outlined text-6xl" style={{ color: colors.textMuted }}>image</span>
              )}
            </div>
          </div>

          {/* Formulario editable */}
          <div className="md:col-span-7 flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <div className="sm:col-span-2 flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Tienda</label>
                <input name="merchant" value={formData.merchant} onChange={handleChange} type="text" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Fecha</label>
                <input name="date" value={formData.date} onChange={handleChange} type="text" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base font-mono focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>RUC</label>
                <input name="ruc" value={formData.ruc} onChange={handleChange} type="text" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base font-mono focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Boleta Electrónica</label>
                <input name="document_number" value={formData.document_number} onChange={handleChange} type="text" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base font-mono focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Categoría</label>
                <input name="category" value={formData.category} onChange={handleChange} type="text" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-3 rounded-lg border text-base focus:outline-none focus:border-blue-500" />
              </div>

              {/* CAMPO DE DESCRIPCIÓN MÁS GRANDE */}
              <div className="sm:col-span-2 flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Descripción</label>
                <textarea 
                  name="description" 
                  value={formData.description} 
                  onChange={handleChange} 
                  rows={6} 
                  style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} 
                  className="w-full px-4 py-3 rounded-lg border text-base resize-y focus:outline-none focus:border-blue-500" 
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: colors.textMuted }}>Monto Total</label>
                <input name="total_amount" value={formData.total_amount} onChange={handleChange} type="number" step="0.01" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.primary }} className="w-full px-4 py-3 rounded-lg border text-xl font-mono font-bold focus:outline-none focus:border-blue-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-4 pt-6 border-t" style={{ borderColor: colors.border }}>
          <button onClick={onClose} style={{ color: colors.textMuted }} className="px-6 py-3 rounded-full text-base font-medium hover:bg-black/5 transition-colors">
            Descartar
          </button>
          <button 
            onClick={() => imagePreview && onSave(formData, imagePreview)}
            style={{ backgroundColor: colors.primary, color: colors.primaryText }} 
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-base font-medium hover:opacity-90 transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-xl">check_circle</span>
            Guardar y Enviar
          </button>
        </div>
      </div>
    </div>
  )
}