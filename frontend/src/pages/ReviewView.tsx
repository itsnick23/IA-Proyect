import { useState, useRef, useEffect } from 'react'
import { themes } from '../config'

interface ReceiptData {
  merchant: string;
  date: string;
  ruc: string;
  document_number: string;
  category: string;
  description: string;
  total_amount: number | string;
}

interface ReviewViewProps {
  data: ReceiptData | null;
  imagePreview: string | null;
  fileName: string | null;
  isManual: boolean;
  onBack: () => void;
  onSave: (data: ReceiptData, image: string) => void;
  colors: typeof themes['corporate']['light'];
}

export default function ReviewView({ data, imagePreview, fileName, isManual, onBack, onSave, colors }: ReviewViewProps) {
  const formatDateToDDMMYYYY = (dateStr: string) => {
    if (!dateStr) return ''
    if (dateStr.includes('/')) return dateStr
    const parts = dateStr.split('-')
    if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`
    return dateStr
  }

  const initialData = data ? { ...data, date: formatDateToDDMMYYYY(data.date) } : {
    merchant: '', date: '', ruc: '', document_number: '', category: '', description: '', total_amount: ''
  }

  const [formData, setFormData] = useState<ReceiptData>(initialData)
  
  const [zoom, setZoom] = useState(1)
  const [panPosition, setPanPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  const [isCalendarOpen, setIsCalendarOpen] = useState(false)
  const [isCategoryOpen, setIsCategoryOpen] = useState(false)
  
  const calendarRef = useRef<HTMLDivElement>(null)
  const categoryRef = useRef<HTMLDivElement>(null)

  // Estados para el Tooltip
  const [hoveredField, setHoveredField] = useState<string | null>(null)
  const [isTooltipVisible, setIsTooltipVisible] = useState(false)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) setIsCalendarOpen(false)
      if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) setIsCategoryOpen(false)
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const [currentMonth, setCurrentMonth] = useState(() => {
    const parts = formData.date.split('/')
    if (parts.length === 3) {
      const d = new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, 1)
      if (!isNaN(d.getTime())) return d
    }
    return new Date()
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleRucChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, ruc: e.target.value.replace(/[^0-9]/g, '') })
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, total_amount: e.target.value.replace(/[^0-9.]/g, '') })
  }

  const handleBoletaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, document_number: e.target.value.toUpperCase() })
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length > 8) value = value.slice(0, 8)
    let formatted = ''
    if (value.length > 4) formatted = `${value.slice(0, 2)}/${value.slice(2, 4)}/${value.slice(4, 8)}`
    else if (value.length > 2) formatted = `${value.slice(0, 2)}/${value.slice(2, 4)}`
    else formatted = value
    setFormData({ ...formData, date: formatted })
  }

  const handleDateSelect = (day: number) => {
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    const dayStr = String(selectedDate.getDate()).padStart(2, '0')
    const monthStr = String(selectedDate.getMonth() + 1).padStart(2, '0')
    const yearStr = selectedDate.getFullYear()
    setFormData({ ...formData, date: `${dayStr}/${monthStr}/${yearStr}` })
    setIsCalendarOpen(false)
  }

  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate()
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay()

  const renderCalendar = () => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const daysInMonth = getDaysInMonth(year, month)
    const firstDay = getFirstDayOfMonth(year, month)
    const [selectedDay, selectedMonth, selectedYear] = formData.date.split('/')
    const isCurrentMonth = parseInt(selectedMonth) === (month + 1) && parseInt(selectedYear) === year

    const days = []
    for (let i = 0; i < firstDay; i++) days.push(<div key={`empty-${i}`} className="h-9 w-9"></div>)
    for (let d = 1; d <= daysInMonth; d++) {
      const isSelected = isCurrentMonth && parseInt(selectedDay) === d
      days.push(
        <button key={d} onClick={() => handleDateSelect(d)}
          style={{ 
            backgroundColor: isSelected ? colors.primary : 'transparent', 
            color: isSelected ? colors.primaryText : colors.textMain 
          }}
          className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-medium calendar-day ${isSelected ? 'selected-day' : ''}`}
        >
          {d}
        </button>
      )
    }
    return days
  }

  const handleSave = () => { if (imagePreview) onSave(formData, imagePreview) }

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 5))
  const handleZoomOut = () => {
    setZoom(prev => {
      const newZoom = Math.max(prev - 0.25, 1)
      const factor = (newZoom - 1) / (5 - 1)
      setPanPosition(prevPan => ({ x: prevPan.x * factor, y: prevPan.y * factor }))
      return newZoom
    })
  }
  const handleResetZoom = () => { setZoom(1); setPanPosition({ x: 0, y: 0 }) }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true)
      dragStart.current = { x: e.clientX - panPosition.x, y: e.clientY - panPosition.y }
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1 && containerRef.current && imgRef.current) {
      e.preventDefault()
      const container = containerRef.current
      const img = imgRef.current
      const scaledWidth = img.offsetWidth * zoom
      const scaledHeight = img.offsetHeight * zoom
      const maxX = Math.max(0, (scaledWidth - container.offsetWidth) / 2)
      const maxY = Math.max(0, (scaledHeight - container.offsetHeight) / 2)
      let newX = e.clientX - dragStart.current.x
      let newY = e.clientY - dragStart.current.y
      newX = Math.max(-maxX, Math.min(maxX, newX))
      newY = Math.max(-maxY, Math.min(maxY, newY))
      setPanPosition({ x: newX, y: newY })
    }
  }
  const handleMouseUp = () => setIsDragging(false)

  const categories = ['Alimentación', 'Hospedaje', 'Transporte', 'Vuelos', 'Suministros', 'Software', 'Otros']

  // Manejo del Tooltip con tiempo de salida
  const handleMouseEnter = (id: string) => {
    setHoveredField(id)
    setIsTooltipVisible(true)
  }

  const handleMouseLeave = () => {
    setIsTooltipVisible(false)
    // Espera a que termine la animación de salida (200ms) antes de quitarlo del DOM
    setTimeout(() => {
      setHoveredField(null)
    }, 200)
  }

  // Componente Tooltip mejorado
  const CustomTooltip = ({ id, text }: { id: string, text: string }) => {
    if (hoveredField !== id) return null;
    return (
      <div 
        style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }}
        className={`absolute top-full left-0 mt-2 w-60 p-3 text-xs rounded-lg shadow-xl border z-50 text-center ${isTooltipVisible ? 'animate-tooltip-in' : 'animate-tooltip-out'}`}
      >
        <span style={{ color: colors.textMain }}>{text}</span>
        <div 
          style={{ borderBottomColor: colors.cardWhite }} 
          className="absolute bottom-full left-4 border-4 border-transparent"
        ></div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-[1vw] py-[1vw] flex flex-col gap-[1.5vw]">
      
      <header className="flex flex-col gap-[0.5vw] px-[0.5vw]">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold" style={{ color: colors.textMain }}>Revisión de comprobante</h1>
          {!isManual && (
            <span style={{ backgroundColor: '#DCFCE7', color: '#14532D' }} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium">
              <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
              Extraído con IA
            </span>
          )}
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[1.5vw] items-stretch flex-1">
        
        <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="lg:col-span-6 border rounded-xl shadow-sm p-[1.5vw] flex flex-col justify-between gap-[1.5vw]">
          
          <div className="flex flex-col gap-[1vw] h-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1vw]">
              
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-medium" style={{ color: colors.textMuted }}>Tienda</label>
                <input name="merchant" value={formData.merchant} onChange={handleChange} type="text" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-blue-500" />
              </div>

              {/* FECHA */}
              <div className="flex flex-col gap-1.5 relative" ref={calendarRef}>
                <label 
                  className="text-xs font-medium transition-colors w-fit cursor-default" 
                  style={{ color: !isManual ? '#EF4444' : colors.textMuted }}
                  onMouseEnter={() => handleMouseEnter('fecha')}
                  onMouseLeave={handleMouseLeave}
                >
                  Fecha
                </label>
                <CustomTooltip id="fecha" text="Recuerda siempre chequear este apartado, la IA no es perfecta y puede cometer errores." />

                <div className="relative">
                  <input name="date" value={formData.date} onChange={handleDateChange} placeholder="DD/MM/AAAA" maxLength={10} style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-2.5 rounded-lg border text-sm font-mono focus:outline-none focus:border-blue-500 pr-10" />
                  <button onClick={() => { setIsCalendarOpen(!isCalendarOpen); setIsCategoryOpen(false); }} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-black/10 rounded-md transition-colors" style={{ color: colors.textMuted }}>
                    <span className="material-symbols-outlined text-lg">calendar_today</span>
                  </button>
                </div>

                {isCalendarOpen && (
                  <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="absolute top-full left-0 mt-2 w-64 border rounded-xl shadow-2xl z-50 p-4 animate-dropdown">
                    <div className="flex items-center justify-between mb-4">
                      <button onClick={prevMonth} className="p-1.5 hover:bg-black/5 rounded-full transition-colors"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
                      <span className="text-sm font-bold capitalize" style={{ color: colors.textMain }}>{currentMonth.toLocaleString('es-ES', { month: 'long', year: 'numeric' })}</span>
                      <button onClick={nextMonth} className="p-1.5 hover:bg-black/5 rounded-full transition-colors"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center mb-2">
                      {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map(d => <span key={d} className="text-xs font-bold" style={{ color: colors.textMuted }}>{d}</span>)}
                    </div>
                    <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>
                  </div>
                )}
              </div>

              {/* RUC */}
              <div className="flex flex-col gap-1.5 relative">
                <label 
                  className="text-xs font-medium transition-colors w-fit cursor-default" 
                  style={{ color: !isManual ? '#EF4444' : colors.textMuted }}
                  onMouseEnter={() => handleMouseEnter('ruc')}
                  onMouseLeave={handleMouseLeave}
                >
                  RUC
                </label>
                <CustomTooltip id="ruc" text="Recuerda siempre chequear este apartado, la IA no es perfecta y puede cometer errores." />

                <input name="ruc" value={formData.ruc} onChange={handleRucChange} type="text" placeholder="Solo números" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-2.5 rounded-lg border text-sm font-mono focus:outline-none focus:border-blue-500" />
              </div>

              {/* BOLETA */}
              <div className="flex flex-col gap-1.5 relative">
                <label 
                  className="text-xs font-medium transition-colors w-fit cursor-default" 
                  style={{ color: !isManual ? '#EF4444' : colors.textMuted }}
                  onMouseEnter={() => handleMouseEnter('boleta')}
                  onMouseLeave={handleMouseLeave}
                >
                  Boleta Electrónica
                </label>
                <CustomTooltip id="boleta" text="Recuerda siempre chequear este apartado, la IA no es perfecta y puede cometer errores." />

                <input name="document_number" value={formData.document_number} onChange={handleBoletaChange} type="text" placeholder="Ej. B624-0035487" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full px-4 py-2.5 rounded-lg border text-sm font-mono uppercase focus:outline-none focus:border-blue-500" />
              </div>

              {/* CATEGORÍA */}
              <div className="flex flex-col gap-1.5 relative" ref={categoryRef}>
                <label className="text-xs font-medium" style={{ color: colors.textMuted }}>Categoría</label>
                <div onClick={() => { setIsCategoryOpen(!isCategoryOpen); setIsCalendarOpen(false); }} style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: formData.category ? colors.textMain : colors.textMuted }} className="w-full px-4 py-2.5 rounded-lg border text-sm cursor-pointer flex items-center justify-between hover:border-gray-400 transition-colors">
                  <span>{formData.category || 'Selecciona una categoría'}</span>
                  <span className="material-symbols-outlined text-lg">expand_more</span>
                </div>

                {isCategoryOpen && (
                  <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="absolute top-full left-0 mt-1 w-full border rounded-xl shadow-2xl z-50 py-1 max-h-48 overflow-y-auto no-scrollbar animate-dropdown">
                    {categories.map(cat => (
                      <button key={cat} onClick={() => { setFormData({ ...formData, category: cat }); setIsCategoryOpen(false); }} style={{ backgroundColor: formData.category === cat ? colors.primary : 'transparent', color: formData.category === cat ? colors.primaryText : colors.textMain }} className="w-full text-left px-4 py-2.5 text-sm font-medium category-option">
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 flex-1">
              <label className="text-xs font-medium" style={{ color: colors.textMuted }}>Descripción</label>
              <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Detalla los productos o servicios..." style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="w-full flex-1 px-4 py-3 rounded-lg border text-sm resize-none focus:outline-none focus:border-blue-500 no-scrollbar overflow-y-auto" />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium" style={{ color: colors.textMuted }}>Monto Total</label>
              <input name="total_amount" value={formData.total_amount} onChange={handleAmountChange} type="text" inputMode="decimal" placeholder="0.00" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.primary }} className="w-full px-4 py-3 rounded-lg border text-xl font-mono font-bold focus:outline-none focus:border-blue-500" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-[1vw] border-t" style={{ borderColor: colors.border }}>
            <button onClick={onBack} style={{ color: colors.textMuted }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200 hover:bg-red-500/10 hover:text-red-500">
              <span className="material-symbols-outlined text-lg">delete_outline</span>
              Descartar
            </button>
            <button onClick={handleSave} style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98]">
              <span className="material-symbols-outlined text-lg">check_circle</span>
              Guardar
            </button>
          </div>
        </div>

        <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="lg:col-span-6 border rounded-xl shadow-sm p-[1.5vw] flex flex-col gap-[1vw]">
          
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b" style={{ borderColor: colors.border }}>
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="material-symbols-outlined text-xl" style={{ color: colors.primary }}>receipt_long</span>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-semibold truncate" style={{ color: colors.textMain }}>{fileName || 'boleta_adjunta.jpg'}</span>
                <span className="text-xs font-mono" style={{ color: colors.textMuted }}>Imagen</span>
              </div>
            </div>

            <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="inline-flex items-center gap-1 p-1 rounded-full border">
              <button onClick={handleZoomOut} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors" style={{ color: colors.textMuted }}>
                <span className="material-symbols-outlined text-lg">zoom_out</span>
              </button>
              <span className="text-xs font-mono px-2 min-w-[50px] text-center" style={{ color: colors.textMain }}>{Math.round(zoom * 100)}%</span>
              <button onClick={handleZoomIn} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors" style={{ color: colors.textMuted }}>
                <span className="material-symbols-outlined text-lg">zoom_in</span>
              </button>
              <button onClick={handleResetZoom} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors" style={{ color: colors.textMuted }}>
                <span className="material-symbols-outlined text-lg">restart_alt</span>
              </button>
            </div>
          </div>

          <div ref={containerRef} style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className={`flex-1 rounded-xl border overflow-hidden relative min-h-[400px] flex items-center justify-center ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
            {imagePreview ? (
              <img ref={imgRef} src={imagePreview} alt="Boleta" draggable={false} style={{ transform: `scale(${zoom}) translate(${panPosition.x / zoom}px, ${panPosition.y / zoom}px)`, transition: isDragging ? 'none' : 'transform 0.15s ease' }} className="max-h-[500px] w-auto rounded-lg object-contain shadow-lg select-none" />
            ) : (
              <span className="material-symbols-outlined text-6xl" style={{ color: colors.textMuted }}>image</span>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}