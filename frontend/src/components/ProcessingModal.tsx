import { themes } from '../config'

interface ProcessingModalProps {
  isOpen: boolean;
  onClose: () => void;
  colors: typeof themes['corporate']['light'];
}

export default function ProcessingModal({ isOpen, onClose, colors }: ProcessingModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-6">
      <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="w-full max-w-lg rounded-xl shadow-2xl border p-8 flex flex-col gap-7">
        
        <div className="flex items-center justify-between gap-4">
          <div style={{ backgroundColor: '#DCFCE7', color: '#14532D' }} className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium">
            <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
            Lectura inteligente
          </div>
          <button onClick={onClose} style={{ color: colors.textMuted }} className="hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex flex-col items-center text-center gap-6">
          <div style={{ borderColor: colors.border, backgroundColor: colors.cardGray }} className="relative w-44 h-56 rounded-xl overflow-hidden border shadow-md flex items-center justify-center">
            <span className="material-symbols-outlined text-6xl" style={{ color: colors.textMuted }}>receipt_long</span>
            {/* Línea de escaneo animada */}
            <div className="absolute inset-x-0 h-0.5 animate-[scan_2s_ease-in-out_infinite]" style={{ backgroundColor: colors.primary, boxShadow: `0 0 12px ${colors.primary}` }}></div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full border-[3px] animate-spin" style={{ borderColor: colors.cardGray, borderTopColor: colors.primary }}></div>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold" style={{ color: colors.textMain }}>Analizando comprobante con IA...</h2>
              <p className="text-sm" style={{ color: colors.textMuted }}>Extrayendo comercio, fecha, monto total y categoría automáticamente</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}