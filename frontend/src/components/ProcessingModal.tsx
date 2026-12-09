import { themes } from '../config'

interface ProcessingModalProps {
  isOpen: boolean;
  onClose: () => void;
  imagePreview: string | null; // NUEVO: Recibir la imagen
  colors: typeof themes['corporate']['light'];
}

export default function ProcessingModal({ isOpen, onClose, imagePreview, colors }: ProcessingModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-6 animate-modal-bg">
      
      {/* Hacemos el cuadro más grande (max-w-2xl) y con más padding */}
      <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="w-full max-w-2xl rounded-2xl shadow-2xl border p-12 flex flex-col gap-10 animate-modal-content">
        
        <div className="flex items-center justify-between gap-4">
          <div style={{ backgroundColor: '#DCFCE7', color: '#14532D' }} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold">
            <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
            Lectura inteligente
          </div>
          <button onClick={onClose} style={{ color: colors.textMuted }} className="hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-500/10">
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        <div className="flex flex-col items-center text-center gap-8">
          
          {/* Contenedor de la imagen con efecto de escaneo */}
          <div 
            style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} 
            className="relative w-64 h-80 rounded-xl overflow-hidden border-2 shadow-lg flex items-center justify-center"
          >
            {imagePreview ? (
              <img 
                src={imagePreview} 
                alt="Comprobante" 
                className="w-full h-full object-cover opacity-90" 
              />
            ) : (
              <span className="material-symbols-outlined text-6xl" style={{ color: colors.textMuted }}>receipt_long</span>
            )}

            {/* Línea de escaneo animada */}
            <div 
              className="absolute inset-x-0 h-1 bg-green-500 shadow-[0_0_15px_#22C55E]" 
              style={{ 
                animation: 'scan 2s ease-in-out infinite',
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.8)'
              }}
            />
            
            {/* Overlay oscuro sutil para que resalte la línea de escaneo */}
            <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>
          </div>

          {/* Spinner y Texto */}
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-4 animate-spin" style={{ borderColor: colors.cardGray, borderTopColor: colors.primary }}></div>
            
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold" style={{ color: colors.textMain }}>
                Analizando comprobante con IA...
              </h2>
              <p className="text-base" style={{ color: colors.textMuted }}>
                Extrayendo comercio, fecha, monto total y categoría automáticamente
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}