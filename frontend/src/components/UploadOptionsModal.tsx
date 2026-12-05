import { useRef } from 'react'
import { themes } from '../config'

interface UploadOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFileSelected: (file: File, isAI: boolean) => void;
  colors: typeof themes['corporate']['light'];
}

export default function UploadOptionsModal({ isOpen, onClose, onFileSelected, colors }: UploadOptionsModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const isAI = useRef(false)

  if (!isOpen) return null

  const handleManualClick = () => {
    isAI.current = false
    fileInputRef.current?.click()
  }

  const handleAIClick = () => {
    isAI.current = true
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelected(file, isAI.current)
    }
    // Limpiar el input para permitir subir la misma foto de nuevo
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-6">
      <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="w-full max-w-xl rounded-xl shadow-2xl border p-8 flex flex-col gap-7">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xl font-semibold" style={{ color: colors.textMain }}>Subir comprobante</h2>
            <p className="text-sm" style={{ color: colors.textMuted }}>
              Selecciona cómo deseas cargar tu boleta o factura al sistema
            </p>
          </div>
          <button onClick={onClose} style={{ color: colors.textMuted }} className="hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Input oculto de archivos */}
        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />

        {/* Opciones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Subir Manualmente */}
          <button onClick={handleManualClick} style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="text-left group border hover:border-blue-500 rounded-xl p-6 flex flex-col justify-between gap-5 transition-all">
            <div className="flex items-center justify-between gap-2">
              <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="w-12 h-12 rounded-xl border flex items-center justify-center transition-colors group-hover:bg-blue-500 group-hover:text-white">
                <span className="material-symbols-outlined text-2xl">upload_file</span>
              </div>
              <span style={{ backgroundColor: colors.warning, color: colors.warningText }} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium">
                <span className="material-symbols-outlined text-[14px]">tune</span>
                Control total
              </span>
            </div>
            <div className="flex flex-col gap-1.5 text-left">
              <span className="text-base font-semibold" style={{ color: colors.textMain }}>Subir manualmente</span>
              <span className="text-xs" style={{ color: colors.textMuted }}>
                Adjunta el archivo e ingresa el comercio, monto y fecha por tu cuenta.
              </span>
            </div>
          </button>

          {/* Subir con IA */}
          <button onClick={handleAIClick} style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="text-left group border hover:border-blue-500 rounded-xl p-6 flex flex-col justify-between gap-5 transition-all">
            <div className="flex items-center justify-between gap-2">
              <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="w-12 h-12 rounded-xl border flex items-center justify-center transition-colors group-hover:bg-blue-500 group-hover:text-white">
                <span className="material-symbols-outlined text-2xl">document_scanner</span>
              </div>
              <span style={{ backgroundColor: '#DCFCE7', color: '#14532D' }} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium">
                <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
                Rápido
              </span>
            </div>
            <div className="flex flex-col gap-1.5 text-left">
              <span className="text-base font-semibold" style={{ color: colors.textMain }}>Subir con IA</span>
              <span className="text-xs" style={{ color: colors.textMuted }}>
                Escanea tu boleta para extraer comercio, fecha, total y categoría al instante.
              </span>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end pt-2 border-t" style={{ borderColor: colors.border }}>
          <button onClick={onClose} style={{ color: colors.textMuted }} className="px-5 py-2.5 rounded-full text-sm font-medium hover:bg-black/5 transition-colors">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  )
}