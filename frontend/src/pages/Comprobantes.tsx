import { useState } from 'react'
import toast from 'react-hot-toast'
import { themes } from '../config'
import UploadOptionsModal from '../components/UploadOptionsModal'
import ProcessingModal from '../components/ProcessingModal'
import ReviewView from './ReviewView'

interface ReceiptItem {
  id: string;
  title: string;
  amount: string;
  date: string;
  type: string;
  size: string;
  status: string;
  image: string | null;
}

interface ComprobantesProps {
  colors: typeof themes['corporate']['light'];
}

export default function Comprobantes({ colors }: ComprobantesProps) {
  const [isUploadOpen, setIsUploadOpen] = useState(false)
  const [isProcessingOpen, setIsProcessingOpen] = useState(false)
  
  // Estados para la vista inline de revisión
  const [isReviewViewOpen, setIsReviewViewOpen] = useState(false)
  const [isManual, setIsManual] = useState(false)
  
  const [receiptData, setReceiptData] = useState<any>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)

  const [receipts, setReceipts] = useState<ReceiptItem[]>([
    { id: 'CMP-448', title: 'Factura Marriott MTY', amount: '$540.00', date: '04 Dic 2026', type: 'pdf', size: '248 KB', status: 'Validado', image: null },
    { id: 'CMP-446', title: 'Ticket Restaurante La Nacional', amount: '$94.50', date: '02 Dic 2026', type: 'img', size: '1.2 MB', status: 'Pendiente', image: null },
    { id: 'CMP-444', title: 'Boleto Aeroméxico GDL', amount: '$418.00', date: '01 Dic 2026', type: 'pdf', size: '184 KB', status: 'Validado', image: null },
    { id: 'CMP-443', title: 'Recibo Notion Plus', amount: '$120.00', date: '03 Dic 2026', type: 'pdf', size: '112 KB', status: 'Pendiente', image: null },
    { id: 'CMP-440', title: 'Comprobante Casetas QRO', amount: '$68.20', date: '27 Nov 2026', type: 'img', size: '890 KB', status: 'Validado', image: null },
    { id: 'CMP-438', title: 'Ticket Taxi Aeropuerto', amount: '$32.00', date: '25 Nov 2026', type: 'img', size: '640 KB', status: 'Ilegible', image: null },
  ])

  const handleFileSelected = async (file: File, useAI: boolean) => {
    setIsUploadOpen(false)
    const previewUrl = URL.createObjectURL(file)
    setImagePreview(previewUrl)
    setFileName(file.name)

    if (!useAI) {
      setIsManual(true)
      setReceiptData(null)
      setIsReviewViewOpen(true)
      return
    }

    // Lógica IA
    setIsProcessingOpen(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('http://127.0.0.1:8000/api/receipts/scan', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) throw new Error('Error al procesar la imagen')

      const data = await response.json()
      setReceiptData(data)
      setIsManual(false)
      setIsProcessingOpen(false)
      setIsReviewViewOpen(true)
    } catch (error) {
      console.error(error)
      setIsProcessingOpen(false)
      toast.error('No se pudo leer el comprobante')
    }
  }

  const handleSaveReceipt = (editedData: any, image: string) => {
    const newReceipt: ReceiptItem = {
      id: `CMP-${Math.floor(Math.random() * 1000)}`,
      title: editedData.merchant || 'Sin nombre',
      amount: `S/ ${parseFloat(editedData.total_amount || 0).toFixed(2)}`,
      date: editedData.date || 'Sin fecha',
      type: 'img',
      size: '1.0 MB',
      status: 'Validado',
      image: image
    }
    setReceipts([newReceipt, ...receipts])
    setIsReviewViewOpen(false)
    setImagePreview(null)
    setFileName(null)
    toast.success('Comprobante guardado correctamente')
  }

  // Si la vista de revisión está abierta, mostramos solo eso
  if (isReviewViewOpen) {
    return (
      <ReviewView 
        data={receiptData}
        imagePreview={imagePreview}
        fileName={fileName}
        isManual={isManual}
        onBack={() => setIsReviewViewOpen(false)}
        onSave={handleSaveReceipt}
        colors={colors}
      />
    )
  }

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-[0.5vw] py-[0.5vw] flex flex-col gap-[1vw]">
      
      {/* Encabezado */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-[1vw] px-[0.5vw]">
        <div className="flex flex-col gap-[0.2vw]">
          <h1 className="text-[1.8vw] min-text-[22px] font-semibold">Comprobantes</h1>
          <p style={{ color: colors.textMuted }} className="text-[0.85vw] min-text-[12px]">
            Galería de facturas PDF e imágenes de respaldo cargadas al sistema
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[0.6vw]">
          <div className="relative w-full sm:w-[15vw] min-w-[200px]">
            <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-[1.1vw] min-text-[16px] pointer-events-none absolute left-[0.8vw] top-1/2 -translate-y-1/2">search</span>
            <input 
              type="search" 
              placeholder="Buscar factura o folio..." 
              style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} 
              className="w-full pl-[2.2vw] min-pl-[36px] pr-[1vw] py-[0.6vw] rounded-full border text-[0.85vw] min-text-[12px] focus:outline-none focus:border-blue-500" 
            />
          </div>
          
          {/* BOTÓN SIN ANIMACIÓN DE ENTRADA (Solo hover suave) */}
          <button 
            onClick={() => setIsUploadOpen(true)}
            style={{ backgroundColor: colors.primary, color: colors.primaryText }} 
            className="inline-flex items-center justify-center gap-[0.5vw] px-[1.2vw] py-[0.6vw] rounded-full transition-colors duration-200 hover:opacity-90"
          >
            <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]">upload_file</span>
            <span className="text-[0.85vw] min-text-[13px] font-medium">Subir comprobante</span>
          </button>
        </div>
      </header>

      {/* Galería */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[1vw]">
        {receipts.map((receipt) => (
          <article key={receipt.id} style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-[1vw] flex flex-col gap-[0.8vw] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            
            {/* Previsualización del archivo */}
            <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="h-[8vw] min-h-[120px] rounded-lg border flex flex-col items-center justify-center gap-[0.3vw] relative overflow-hidden">
              
              {receipt.image ? (
                <img src={receipt.image} alt={receipt.title} className="w-full h-full object-cover" />
              ) : (
                <>
                  <span style={{ color: receipt.type === 'pdf' ? colors.primary : colors.textMuted }} className="material-symbols-outlined text-[2.5vw] min-text-[36px]">
                    {receipt.type === 'pdf' ? 'picture_as_pdf' : 'image'}
                  </span>
                  <span style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px] font-mono">
                    {receipt.type.toUpperCase()} · {receipt.size}
                  </span>
                </>
              )}
              
              {/* Etiqueta de estado */}
              <span 
                style={{ 
                  backgroundColor: receipt.status === 'Validado' ? '#DCFCE7' : receipt.status === 'Pendiente' ? colors.warning : '#FEE2E2', 
                  color: receipt.status === 'Validado' ? '#14532D' : receipt.status === 'Pendiente' ? colors.warningText : '#7F1D1D' 
                }} 
                className="absolute top-[0.8vw] right-[0.8vw] inline-flex items-center px-[0.6vw] py-[0.2vw] rounded-full text-[0.65vw] min-text-[10px] font-medium z-10"
              >
                {receipt.status}
              </span>
            </div>

            {/* Detalles del comprobante */}
            <div className="flex flex-col gap-[0.2vw]">
              <div className="flex items-center justify-between gap-[0.5vw]">
                <h2 className="text-[0.9vw] min-text-[13px] font-semibold truncate">{receipt.title}</h2>
                <span className="text-[0.9vw] min-text-[13px] font-mono font-medium tabular-nums">{receipt.amount}</span>
              </div>
              <span style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px]">
                {receipt.id} · {receipt.date}
              </span>
            </div>
          </article>
        ))}
      </section>

      {/* Modales */}
      <UploadOptionsModal 
        isOpen={isUploadOpen} 
        onClose={() => setIsUploadOpen(false)} 
        onFileSelected={handleFileSelected}
        colors={colors} 
      />

      <ProcessingModal 
  isOpen={isProcessingOpen} 
  onClose={() => setIsProcessingOpen(false)} 
  imagePreview={imagePreview} // <-- Pasamos la imagen
  colors={colors} 
/>

    </div>
  )
}

