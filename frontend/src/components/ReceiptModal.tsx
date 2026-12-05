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

interface ReceiptModalProps {
  data: ReceiptData | null;
  isOpen: boolean;
  onClose: () => void;
  colors: typeof themes['corporate']['light'];
}

export default function ReceiptModal({ data, isOpen, onClose, colors }: ReceiptModalProps) {
  if (!isOpen || !data) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div 
        style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} 
        className="w-full max-w-lg rounded-xl shadow-2xl border p-6 flex flex-col gap-4 animate-in fade-in zoom-in duration-200"
      >
        <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: colors.border }}>
          <h2 className="text-xl font-semibold flex items-center gap-2" style={{ color: colors.textMain }}>
            <span className="material-symbols-outlined" style={{ color: colors.primary }}>document_scanner</span>
            Datos Detectados
          </h2>
          <button onClick={onClose} style={{ color: colors.textMuted }} className="hover:text-red-500 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <div className="grid grid-cols-3 gap-2 border-b pb-2" style={{ borderColor: colors.border }}>
            <span style={{ color: colors.textMuted }} className="font-medium">Tienda:</span>
            <span className="col-span-2 font-semibold" style={{ color: colors.textMain }}>{data.merchant}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 border-b pb-2" style={{ borderColor: colors.border }}>
            <span style={{ color: colors.textMuted }} className="font-medium">Fecha:</span>
            <span className="col-span-2" style={{ color: colors.textMain }}>{data.date}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 border-b pb-2" style={{ borderColor: colors.border }}>
            <span style={{ color: colors.textMuted }} className="font-medium">RUC:</span>
            <span className="col-span-2" style={{ color: colors.textMain }}>{data.ruc}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 border-b pb-2" style={{ borderColor: colors.border }}>
            <span style={{ color: colors.textMuted }} className="font-medium">Boleta:</span>
            <span className="col-span-2 font-mono" style={{ color: colors.textMain }}>{data.document_number}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 border-b pb-2" style={{ borderColor: colors.border }}>
            <span style={{ color: colors.textMuted }} className="font-medium">Categoría:</span>
            <span className="col-span-2" style={{ color: colors.primary }}>{data.category}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 border-b pb-2" style={{ borderColor: colors.border }}>
            <span style={{ color: colors.textMuted }} className="font-medium">Descripción:</span>
            <span className="col-span-2" style={{ color: colors.textMain }}>{data.description}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2">
            <span style={{ color: colors.textMuted }} className="font-medium">Monto Total:</span>
            <span className="col-span-2 text-lg font-bold" style={{ color: colors.primary }}>S/ {data.total_amount.toFixed(2)}</span>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-4">
          <button 
            onClick={onClose} 
            style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} 
            className="px-4 py-2 rounded-full border text-sm font-medium hover:bg-black/5 transition-colors"
          >
            Cancelar
          </button>
          <button 
            style={{ backgroundColor: colors.primary, color: colors.primaryText }} 
            className="px-6 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-colors shadow-sm"
          >
            Confirmar y Guardar
          </button>
        </div>
      </div>
    </div>
  )
}