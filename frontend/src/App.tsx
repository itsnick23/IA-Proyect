import { useState, useEffect } from 'react'
import type { ThemeColor, ThemeMode } from './config'
import { themes } from './config'
import Settings from './pages/Settings'
import Comprobantes from './pages/Comprobantes'
import Historial from './pages/Historial'
import Requerimientos from './pages/Requerimientos'
import Gastos from './pages/Gastos'
import Rendiciones from './pages/Rendiciones'
import Anticipos from './pages/Anticipos'

export default function App() {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'settings' | 'comprobantes' | 'historial' | 'requerimientos' | 'gastos' | 'rendiciones' | 'anticipos'>('dashboard')
  const [currentColor, setCurrentColor] = useState<ThemeColor>('corporate')
  const [currentMode, setCurrentMode] = useState<ThemeMode>('light')
  const [uiZoom, setUiZoom] = useState<'small' | 'normal' | 'large'>('normal')
  const [slideIndex, setSlideIndex] = useState(0)

  const colors = themes[currentColor][currentMode]

  // EFECTO PARA APLICAR EL ZOOM GLOBAL
  useEffect(() => {
    const html = document.documentElement
    // Limpiamos las clases anteriores
    html.classList.remove('zoom-small', 'zoom-large')
    
    if (uiZoom === 'small') {
      html.classList.add('zoom-small')
    } else if (uiZoom === 'large') {
      html.classList.add('zoom-large')
    }
  }, [uiZoom])

  const carouselData = [
    { title: 'Anticipos activos', badge: '2 vigentes', amount: '$4,650.00', detail: 'Disponible: $5,350.00 de $10,000.00', progress: '46.5%', label1: 'Gastos totales', value1: '$3,641.00', label2: 'Por rendir', value2: '$1,009.00' },
    { title: 'Requerimiento 2', badge: 'Pendiente', amount: '$1,200.00', detail: 'Visita Monterrey Q1', progress: '20%', label1: 'Aprobado', value1: '$0.00', label2: 'Solicitado', value2: '$1,200.00' },
    { title: 'Requerimiento 3', badge: 'Aprobado', amount: '$850.00', detail: 'Insumos de oficina', progress: '100%', label1: 'Entregado', value1: '$850.00', label2: 'Rendido', value2: '$850.00' }
  ]
  const currentData = carouselData[slideIndex]

  return (
    <div 
      style={{ backgroundColor: colors.bgMain, color: colors.textMain }} 
      className="h-screen overflow-hidden p-[1vw] flex flex-col lg:flex-row gap-[1vw] w-full font-sans transition-colors duration-300"
    >
      
      {/* SIDEBAR IZQUIERDO (No afectado por el zoom, siempre legible) */}
      <aside 
        style={{ backgroundColor: colors.sidebar, borderColor: colors.border }} 
        className="w-full lg:w-[17vw] shrink-0 border rounded-xl shadow-sm p-[1vw] flex flex-col justify-between h-full overflow-y-auto no-scrollbar transition-colors duration-300"
      >
        <div className="flex flex-col gap-[1.5vw]">
          <div className="flex items-center justify-between px-[0.5vw] pt-[0.5vw]">
            <a href="#dashboard" className="inline-flex items-center gap-[0.8vw]">
              <span style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="w-[2.5vw] h-[2.5vw] min-w-[32px] min-h-[32px] rounded-full flex items-center justify-center transition-colors duration-300">
                <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3L4 7.5V16.5L12 21L20 16.5V13.5H17V14.75L12 17.55L7 14.75V9.25L12 6.45L17 9.25V10.5H20V7.5L12 3Z" fill="currentColor"></path>
                  <circle cx="12" cy="12" r="2.25" fill="currentColor"></circle>
                </svg>
              </span>
              <span className="text-[1.1vw] min-text-[16px] font-semibold tracking-tight">Contia</span>
            </a>
            <span style={{ backgroundColor: colors.cardGray, color: colors.textMuted }} className="text-[0.7vw] min-text-[12px] font-medium px-[0.6vw] py-[0.2vw] rounded-full">AI</span>
          </div>

          <nav className="flex flex-col gap-[0.3vw]">
            {[
              { icon: 'grid_view', label: 'Dashboard', page: 'dashboard', active: currentPage === 'dashboard' },
              { icon: 'assignment', label: 'Requerimientos', page: 'requerimientos', active: currentPage === 'requerimientos' },
              { icon: 'account_balance_wallet', label: 'Anticipos', page: 'anticipos', active: currentPage === 'anticipos' },
              { icon: 'payments', label: 'Gastos', page: 'gastos', active: currentPage === 'gastos' },
              { icon: 'receipt_long', label: 'Comprobantes', page: 'comprobantes', active: currentPage === 'comprobantes' },
              { icon: 'task_alt', label: 'Rendiciones', page: 'rendiciones', active: currentPage === 'rendiciones' },
              { icon: 'history', label: 'Historial', page: 'historial', active: currentPage === 'historial' },
              { icon: 'settings', label: 'Configuraciones', page: 'settings', active: currentPage === 'settings' },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => setCurrentPage(item.page as any)}
                style={item.active ? { backgroundColor: colors.primary, color: colors.primaryText } : { color: colors.textMuted }}
                className={`flex items-center gap-[0.8vw] px-[1vw] py-[0.6vw] rounded-full transition-colors ${!item.active ? 'hover:bg-black/5' : ''}`}
              >
                <span className="material-symbols-outlined text-[1.2vw] min-text-[18px]">{item.icon}</span>
                <span className="text-[0.9vw] min-text-[14px] font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div style={{ borderColor: colors.border }} className="pt-[1vw] border-t flex items-center justify-between gap-[0.8vw] mt-[1vw]">
          <div className="flex items-center gap-[0.6vw] min-w-0">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrCKXuY7Q2rkUbQlqNCxTsBJkILIVFHNT_ixaE6EppefwaXp0aQXQJFJ41IVPT-BMtzAtYi8gNTV43qHYdcPZ03RMmGQ-SkEB4auw48GJM5hVCyPmU-rBw8KLHFaTtOLloyUwMDfuIVt_YrwqDUmioul3d2hAejy3saSEZv5YOiWPl6eb8l10TttZ-o6NdNRbsGsdScd-kw5GHu81TBIa_Ai82m3o81G30CxjXseTBsLtLz43vrB" alt="Elena Rostova" className="w-[2.2vw] h-[2.2vw] min-w-[32px] min-h-[32px] rounded-full object-cover border border-gray-200 shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-[0.8vw] min-text-[13px] font-medium truncate">Elena Rostova</span>
              <span style={{ color: colors.textMuted }} className="text-[0.65vw] min-text-[11px] truncate">Consultora Senior</span>
            </div>
          </div>
          <button type="button" style={{ color: colors.textMuted }} className="inline-flex items-center justify-center w-[2vw] h-[2vw] min-w-[32px] min-h-[32px] rounded-full hover:bg-black/5 transition-colors shrink-0">
            <span className="material-symbols-outlined text-[1.2vw] min-text-[18px]">logout</span>
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 min-w-0 flex flex-col gap-[1vw] h-full overflow-hidden">
        
        {currentPage === 'settings' ? (
          <Settings 
            currentColor={currentColor} 
            setColor={setCurrentColor} 
            currentMode={currentMode}
            setMode={setCurrentMode}
            currentZoom={uiZoom}
            setZoom={setUiZoom}
            colors={colors} 
            onBack={() => setCurrentPage('dashboard')} 
          />
        ) : currentPage === 'comprobantes' ? (
          <Comprobantes colors={colors} />
        ) : currentPage === 'historial' ? (
          <Historial colors={colors} />
        ) : currentPage === 'requerimientos' ? (
          <Requerimientos colors={colors} />
        ) : currentPage === 'gastos' ? (
          <Gastos colors={colors} />
        ) : currentPage === 'rendiciones' ? (
          <Rendiciones colors={colors} />
        ) : currentPage === 'anticipos' ? (
          <Anticipos colors={colors} />
        ) : (
          <>
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-[1vw] px-[0.5vw] shrink-0">
              <div className="flex flex-col gap-[0.2vw]">
                <h1 className="text-[1.8vw] min-text-[22px] font-semibold">Buenos días, Elena</h1>
                <p style={{ color: colors.textMuted }} className="text-[0.85vw] min-text-[12px]">Resumen financiero de anticipos, gastos y rendiciones · 3 Dic 2026</p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-[0.6vw] w-full md:w-auto mt-[1vw] md:mt-0">
                <button type="button" style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMuted }} className="inline-flex items-center justify-center w-[2.5vw] h-[2.5vw] min-w-[36px] min-h-[36px] rounded-full border hover:bg-black/5 transition-colors">
                  <span className="material-symbols-outlined text-[1.2vw] min-text-[18px]">search</span>
                </button>
                <button type="button" style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMuted }} className="relative inline-flex items-center justify-center w-[2.5vw] h-[2.5vw] min-w-[36px] min-h-[36px] rounded-full border hover:bg-black/5 transition-colors">
                  <span className="material-symbols-outlined text-[1.2vw] min-text-[18px]">notifications</span>
                  <span style={{ backgroundColor: colors.primary }} className="absolute top-[0.6vw] right-[0.6vw] w-[0.4vw] h-[0.4vw] min-w-[6px] min-h-[6px] rounded-full"></span>
                </button>
                <button type="button" style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="inline-flex items-center justify-center gap-[0.5vw] px-[1vw] py-[0.6vw] rounded-full border hover:bg-black/5 transition-colors">
                  <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]">upload_file</span>
                  <span className="text-[0.85vw] min-text-[13px] font-medium">Subir comprobante</span>
                </button>
                <button type="button" style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="inline-flex items-center justify-center gap-[0.5vw] px-[1.2vw] py-[0.6vw] rounded-full hover:opacity-90 transition-colors">
                  <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]">add</span>
                  <span className="text-[0.85vw] min-text-[13px] font-medium">Solicitar anticipo</span>
                </button>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto no-scrollbar px-[0.2vw] py-[0.5vw] flex flex-col gap-[0.8vw]">
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-[0.8vw] items-stretch">
                <article style={{ backgroundColor: colors.darkCard, color: colors.darkCardText }} className="lg:col-span-5 rounded-xl p-[1vw] shadow-sm flex flex-col justify-between gap-[0.8vw] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default">
                  <div className="flex items-center justify-between gap-[0.5vw]">
                    <span className="text-[0.8vw] min-text-[13px] font-medium opacity-80">{currentData.title}</span>
                    <span style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} className="text-[0.65vw] min-text-[11px] font-medium px-[0.5vw] py-[0.1vw] rounded-full">{currentData.badge}</span>
                  </div>
                  <div className="flex flex-col gap-[0.2vw]">
                    <p className="text-[2.3vw] min-text-[30px] font-semibold tabular-nums">{currentData.amount}</p>
                    <p className="text-[0.7vw] min-text-[11px] opacity-80 tabular-nums">{currentData.detail}</p>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} className="w-full h-[0.3vw] min-h-[6px] rounded-full overflow-hidden mt-[0.2vw]">
                      <div style={{ width: currentData.progress, backgroundColor: colors.darkCardText }} className="h-full rounded-full transition-all duration-500"></div>
                    </div>
                  </div>
                  <div style={{ borderColor: 'rgba(255,255,255,0.1)' }} className="grid grid-cols-2 gap-[0.8vw] pt-[0.8vw] border-t">
                    <div className="flex flex-col gap-[0.1vw]">
                      <span className="text-[0.65vw] min-text-[11px] font-medium opacity-80">{currentData.label1}</span>
                      <span className="text-[1.1vw] min-text-[16px] font-semibold tabular-nums">{currentData.value1}</span>
                    </div>
                    <div className="flex flex-col gap-[0.1vw]">
                      <span className="text-[0.65vw] min-text-[11px] font-medium opacity-80">{currentData.label2}</span>
                      <span className="text-[1.1vw] min-text-[16px] font-semibold tabular-nums">{currentData.value2}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-[0.8vw] mt-[0.3vw]">
                    <button onClick={() => setSlideIndex((prev) => (prev === 0 ? carouselData.length - 1 : prev - 1))} className="flex items-center justify-center w-[1.8vw] h-[1.8vw] min-w-[28px] min-h-[28px] rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                      <span className="material-symbols-outlined text-[1vw] min-text-[16px]">chevron_left</span>
                    </button>
                    <div className="flex gap-[0.3vw]">
                      {carouselData.map((_, idx) => (
                        <span key={idx} style={{ backgroundColor: idx === slideIndex ? colors.darkCardText : 'rgba(255,255,255,0.2)' }} className="block w-[0.35vw] h-[0.35vw] min-w-[6px] min-h-[6px] rounded-full"></span>
                      ))}
                    </div>
                    <button onClick={() => setSlideIndex((prev) => (prev === carouselData.length - 1 ? 0 : prev + 1))} className="flex items-center justify-center w-[1.8vw] h-[1.8vw] min-w-[28px] min-h-[28px] rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                      <span className="material-symbols-outlined text-[1vw] min-text-[16px]">chevron_right</span>
                    </button>
                  </div>
                </article>

                <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="lg:col-span-4 border rounded-xl shadow-sm p-[1vw] flex flex-col justify-between gap-[0.8vw] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default">
                  <div className="flex items-start justify-between gap-[0.5vw]">
                    <div className="flex flex-col gap-[0.1vw]">
                      <h2 className="text-[1vw] min-text-[16px] font-semibold">Progreso mensual</h2>
                      <p style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px]">Gastos rendidos · Jul – Dic</p>
                    </div>
                    <span style={{ backgroundColor: colors.cardGray }} className="text-[0.7vw] min-text-[11px] font-medium px-[0.5vw] py-[0.1vw] rounded-full tabular-nums">$3,180</span>
                  </div>
                  <div className="grid grid-cols-6 gap-[0.4vw] items-end h-[6vw] min-h-[70px] pt-[0.3vw]">
                    {[{ l: 'Jul', h: '42%' }, { l: 'Ago', h: '58%' }, { l: 'Sep', h: '48%' }, { l: 'Oct', h: '76%' }, { l: 'Nov', h: '64%' }, { l: 'Dic', h: '88%' }].map((item) => (
                      <div key={item.l} className="flex flex-col items-center gap-[0.2vw] h-full justify-end">
                        <div style={{ height: item.h, backgroundColor: item.l === 'Dic' ? colors.primary : colors.cardGray }} className="w-full rounded-sm transition-colors duration-300"></div>
                        <span style={{ color: item.l === 'Dic' ? colors.textMain : colors.textMuted }} className="text-[0.65vw] min-text-[10px] font-medium">{item.l}</span>
                      </div>
                    ))}
                  </div>
                </article>

                <div className="lg:col-span-3 flex flex-col gap-[0.8vw]">
                  <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="flex-1 border rounded-xl shadow-sm p-[0.8vw] flex flex-col justify-between gap-[0.2vw] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default">
                    <div className="flex items-center justify-between gap-[0.5vw]">
                      <span style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[12px] font-medium">Declaraciones</span>
                      <span style={{ backgroundColor: colors.warning, color: colors.warningText }} className="inline-flex items-center px-[0.4vw] py-[0.1vw] rounded-full text-[0.6vw] min-text-[10px] font-medium">2 items</span>
                    </div>
                    <div className="flex flex-col gap-[0.1vw]">
                      <p className="text-[1.4vw] min-text-[20px] font-semibold tabular-nums">$461.00</p>
                      <span style={{ color: colors.textMuted }} className="text-[0.65vw] min-text-[10px]">Saldo</span>
                    </div>
                  </article>
                  <article style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="flex-1 border rounded-xl p-[0.8vw] flex flex-col justify-between gap-[0.2vw] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default">
                    <div className="flex items-center justify-between gap-[0.5vw]">
                      <span style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[12px] font-medium">Vencimiento</span>
                      <span className="text-[0.6vw] min-text-[10px] font-medium">ADV-2048</span>
                    </div>
                    <div className="flex flex-col gap-[0.1vw]">
                      <p className="text-[1vw] min-text-[16px] font-semibold tabular-nums">18 Dic 2026</p>
                      <span style={{ color: colors.textMuted }} className="text-[0.65vw] min-text-[10px]">En 15 días</span>
                    </div>
                  </article>
                </div>
              </section>

              <section className="grid grid-cols-1 lg:grid-cols-12 gap-[0.8vw] items-stretch">
                <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="lg:col-span-4 border rounded-xl shadow-sm p-[1vw] flex flex-col justify-start gap-[0.8vw] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default">
                  <div className="flex items-center justify-between gap-[0.5vw]">
                    <h2 className="text-[1vw] min-text-[16px] font-semibold">Gastos por categoría</h2>
                    <a href="#gastos" style={{ color: colors.textMuted }} className="text-[0.8vw] min-text-[12px] hover:underline">Ver todos</a>
                  </div>
                  <div className="flex flex-col gap-[0.6vw]">
                    {[{ cat: 'Hospedaje', val: '$1,994.30', pct: '54%' }, { cat: 'Vuelos', val: '$884.00', pct: '24%' }, { cat: 'Transporte', val: '$512.20', pct: '14%' }, { cat: 'Alimentación', val: '$250.50', pct: '8%' }].map((item, i) => (
                      <div key={item.cat} className="flex flex-col gap-[0.2vw]">
                        <div className="flex items-center justify-between">
                          <span className="text-[0.8vw] min-text-[12px]">{item.cat}</span>
                          <span className="text-[0.7vw] min-text-[11px] font-medium tabular-nums">{item.val} · {item.pct}</span>
                        </div>
                        <div style={{ backgroundColor: colors.cardGray }} className="w-full h-[0.3vw] min-h-[6px] rounded-full">
                          <div style={{ width: item.pct, backgroundColor: i === 0 ? colors.primary : colors.textMuted }} className="h-full rounded-full"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>

                <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="lg:col-span-4 border rounded-xl shadow-sm p-[1vw] flex flex-col justify-between gap-[0.6vw] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default">
                  <div className="flex items-center justify-between gap-[0.5vw]">
                    <h2 className="text-[1vw] min-text-[16px] font-semibold">Rendiciones</h2>
                    <a href="#anticipos" style={{ color: colors.textMuted }} className="text-[0.8vw] min-text-[12px] hover:underline">Ver todos</a>
                  </div>
                  <div className="flex flex-col gap-[0.5vw]">
                    {[{ name: 'Q4 Client Summit', date: '18 Dic 2026', amt: '$3,200.00', pct: '67%' }, { name: 'Chicago Site Audit', date: '22 Dic 2026', amt: '$1,450.00', pct: '72%' }].map((r, i) => (
                      <div key={r.name} style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="p-[0.6vw] rounded-md border flex flex-col gap-[0.4vw]">
                        <div className="flex items-start justify-between gap-[0.5vw]">
                          <div>
                            <h3 className="text-[0.85vw] min-text-[13px] font-semibold">{r.name}</h3>
                            <p style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px]">Vence {r.date}</p>
                          </div>
                          <span className="text-[0.7vw] min-text-[11px] font-medium tabular-nums">{r.amt}</span>
                        </div>
                        <div style={{ backgroundColor: colors.border }} className="w-full h-[0.2vw] min-h-[4px] rounded-full">
                          <div style={{ width: r.pct, backgroundColor: colors.primary }} className="h-full rounded-full"></div>
                        </div>
                        <div className="flex items-center justify-between gap-[0.5vw]">
                          <span style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px] tabular-nums">{r.pct} rendido</span>
                          <button type="button" style={i === 0 ? { backgroundColor: colors.primary, color: colors.primaryText } : { backgroundColor: colors.cardWhite, borderColor: colors.border }} className={`px-[0.5vw] py-[0.1vw] rounded-full text-[0.65vw] min-text-[10px] font-medium transition-colors ${i === 0 ? 'hover:opacity-90' : 'border hover:bg-black/5'}`}>
                            {i === 0 ? 'Rendir' : 'Comprobante'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>

                <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="lg:col-span-4 border rounded-xl shadow-sm p-[1vw] flex flex-col justify-start gap-[0.6vw] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default">
                  <div className="flex items-center justify-between gap-[0.5vw]">
                    <h2 className="text-[1vw] min-text-[16px] font-semibold">Requerimientos</h2>
                    <span style={{ backgroundColor: colors.cardGray, color: colors.textMuted }} className="text-[0.65vw] min-text-[10px] font-medium px-[0.4vw] py-[0.1vw] rounded-full">2</span>
                  </div>
                  <div className="flex flex-col gap-[0.5vw]">
                    <div style={{ borderColor: colors.border }} className="p-[0.6vw] rounded-md border flex flex-col gap-[0.4vw]">
                      <div className="flex items-start justify-between gap-[0.5vw]">
                        <div className="flex flex-col">
                          <span className="text-[0.85vw] min-text-[13px] font-semibold">Visita Monterrey Q1</span>
                          <span style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px] font-medium">REQ-892 · $1,200.00</span>
                        </div>
                        <span style={{ backgroundColor: colors.warning, color: colors.warningText }} className="inline-flex items-center px-[0.4vw] py-[0.1vw] rounded-full text-[0.6vw] min-text-[10px] font-medium shrink-0">Pendiente</span>
                      </div>
                      <div className="flex items-center justify-end gap-[0.3vw] pt-[0.1vw]">
                        <button type="button" style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="px-[0.5vw] py-[0.1vw] rounded-full border text-[0.65vw] min-text-[10px] font-medium hover:bg-black/5 transition-colors">Revisar</button>
                        <button type="button" style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="px-[0.5vw] py-[0.1vw] rounded-full text-[0.65vw] min-text-[10px] font-medium hover:opacity-90 transition-colors">Aprobar</button>
                      </div>
                    </div>
                    <div style={{ borderColor: colors.border }} className="p-[0.6vw] rounded-md border flex flex-col gap-[0.4vw]">
                      <div className="flex items-start justify-between gap-[0.5vw]">
                        <div className="flex flex-col">
                          <span className="text-[0.85vw] min-text-[13px] font-semibold">Marriott Chicago</span>
                          <span style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px] font-medium">CMP-441 · $412.50</span>
                        </div>
                        <span style={{ backgroundColor: '#FEE2E2', color: '#7F1D1D' }} className="inline-flex items-center px-[0.4vw] py-[0.1vw] rounded-full text-[0.6vw] min-text-[10px] font-medium shrink-0">Sin XML</span>
                      </div>
                      <div className="flex items-center justify-end gap-[0.3vw] pt-[0.1vw]">
                        <button type="button" style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="px-[0.5vw] py-[0.1vw] rounded-full border text-[0.65vw] min-text-[10px] font-medium hover:bg-black/5 transition-colors">Subir XML</button>
                      </div>
                    </div>
                  </div>
                </article>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  )
}