import { useRef, useState } from 'react'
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
  
  // Estado para controlar la animación de salida
  const [isClosing, setIsClosing] = useState(false)

  if (!isOpen) return null

  // Función para cerrar con animación
  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsClosing(false)
      onClose()
    }, 200) // Espera a que termine la animación (0.2s)
  }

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
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div 
      role="dialog" 
      aria-modal="true" 
      className={`fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-6 ${isClosing ? 'animate-modal-bg-out' : 'animate-modal-bg'}`}
    >
      
      <div 
        style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} 
        className={`w-full max-w-3xl rounded-2xl shadow-2xl border p-10 flex flex-col gap-8 ${isClosing ? 'animate-modal-content-out' : 'animate-modal-content'}`}
      >
        
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-bold" style={{ color: colors.textMain }}>Subir comprobante</h2>
            <p className="text-base" style={{ color: colors.textMuted }}>
              Selecciona cómo deseas cargar tu boleta o factura al sistema
            </p>
          </div>
          <button onClick={handleClose} style={{ color: colors.textMuted }} className="hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-500/10">
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />

        {/* Opciones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Subir Manualmente */}
          <button 
            onClick={handleManualClick} 
            style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} 
            className="text-left group border hover:border-blue-500 rounded-xl p-8 flex flex-col justify-between gap-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
          >
            <div className="flex items-center justify-between gap-2">
              <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="w-14 h-14 rounded-xl border flex items-center justify-center transition-colors group-hover:bg-blue-500 group-hover:text-white">
                <span className="material-symbols-outlined text-3xl">upload_file</span>
              </div>
              <span style={{ backgroundColor: colors.warning, color: colors.warningText }} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium">
                <span className="material-symbols-outlined text-[16px]">tune</span>
                Control total
              </span>
            </div>
            <div className="flex flex-col gap-2 text-left">
              <span className="text-xl font-semibold" style={{ color: colors.textMain }}>Subir manualmente</span>
              <span className="text-sm leading-relaxed" style={{ color: colors.textMuted }}>
                Adjunta el archivo e ingresa el comercio, monto y fecha por tu cuenta.
              </span>
            </div>
          </button>

          {/* Subir con IA */}
          <button 
            onClick={handleAIClick} 
            style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} 
            className="text-left group border hover:border-blue-500 rounded-xl p-8 flex flex-col justify-between gap-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
          >
            <div className="flex items-center justify-between gap-2">
              <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="w-14 h-14 rounded-xl border flex items-center justify-center transition-colors group-hover:bg-blue-500 group-hover:text-white">
                <span className="material-symbols-outlined text-3xl">document_scanner</span>
              </div>
              <span style={{ backgroundColor: '#DCFCE7', color: '#14532D' }} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium">
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                Rápido
              </span>
            </div>
            <div className="flex flex-col gap-2 text-left">
              <span className="text-xl font-semibold" style={{ color: colors.textMain }}>Subir con IA</span>
              <span className="text-sm leading-relaxed" style={{ color: colors.textMuted }}>
                Escanea tu boleta para extraer comercio, fecha, total y categoría al instante.
              </span>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end pt-4 border-t" style={{ borderColor: colors.border }}>
          <button 
            onClick={handleClose} 
            style={{ color: colors.textMuted }} 
            className="px-6 py-3 rounded-full text-base font-medium transition-all duration-300 hover:scale-105 hover:text-white hover:bg-red-500/80 active:scale-95"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  )
}