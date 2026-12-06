import type { ThemeColor, ThemeMode } from '../config'
import { themes } from '../config'

interface SettingsProps {
  currentColor: ThemeColor;
  setColor: (color: ThemeColor) => void;
  currentMode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  currentZoom: 'small' | 'normal' | 'large';
  setZoom: (zoom: 'small' | 'normal' | 'large') => void;
  colors: typeof themes['corporate']['light'];
  onBack: () => void;
}

export default function Settings({ currentColor, setColor, currentMode, setMode, currentZoom, setZoom, colors, onBack }: SettingsProps) {
  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-[1vw] py-[1vw] flex flex-col gap-[1.5vw]">
      
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-[1vw] px-[0.5vw]">
        <div className="flex flex-col gap-[0.2vw]">
          <h1 className="text-[1.8vw] min-text-[22px] font-semibold">Configuración</h1>
          <p style={{ color: colors.textMuted }} className="text-[0.85vw] min-text-[12px]">
            Personaliza la apariencia de la aplicación, preferencias del sistema y privacidad
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-[0.6vw]">
          <button onClick={onBack} style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="px-[1vw] py-[0.6vw] rounded-full border text-[0.85vw] min-text-[13px] font-medium hover:bg-black/5 transition-colors">
            Descartar
          </button>
          <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="flex items-center gap-[0.5vw] px-[1vw] py-[0.6vw] rounded-full text-[0.85vw] min-text-[13px] font-medium hover:opacity-90 transition-colors">
            <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]">check</span>
            Guardar cambios
          </button>
        </div>
      </header>

      <section>
        <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-[1.5vw] flex flex-col gap-[1.5vw]">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[0.5vw]">
            <div className="flex flex-col gap-[0.1vw]">
              <h2 className="text-[1.1vw] min-text-[16px] font-semibold">Temas y Apariencia</h2>
              <p style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px]">Elige el modo visual, el color de acento y el nivel de zoom</p>
            </div>
            <span style={{ backgroundColor: colors.cardGray, color: colors.textMuted, borderColor: colors.border }} className="inline-flex items-center gap-[0.5vw] px-[0.6vw] py-[0.2vw] rounded-full border text-[0.7vw] min-text-[11px] self-start sm:self-auto">
              <span style={{ backgroundColor: colors.primary }} className="w-[0.5vw] h-[0.5vw] min-w-[6px] min-h-[6px] rounded-full"></span>
              Tema activo: {currentMode === 'dark' ? 'Oscuro' : 'Claro'} · {themes[currentColor].name}
            </span>
          </div>

          {/* Modo de tema */}
          <div className="flex flex-col gap-[0.8vw]">
            <span style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px] font-medium">Modo de tema</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[1vw]">
              
              <button onClick={() => setMode('light')} style={{ backgroundColor: colors.cardGray, borderColor: currentMode === 'light' ? colors.primary : colors.border }} className={`text-left p-[1vw] rounded-lg border-2 transition-colors flex flex-col gap-[0.8vw] ${currentMode === 'light' ? 'border-2' : 'border-1'}`}>
                <div className="w-full h-[6vw] min-h-[80px] rounded-md bg-[#F7F7F6] border border-[#E2E0DC] p-[0.6vw] flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-[0.4vw]">
                      <span className="w-[0.6vw] h-[0.6vw] min-w-[8px] min-h-[8px] rounded-full bg-[#008272]"></span>
                      <span className="w-[2.5vw] min-w-[30px] h-[0.4vw] min-h-[4px] rounded-full bg-[#D6D3D1]"></span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-[0.4vw]">
                    <div className="h-[2.5vw] min-h-[30px] rounded bg-white border border-[#E7E5E4]"></div>
                    <div className="h-[2.5vw] min-h-[30px] rounded bg-white border border-[#E7E5E4]"></div>
                    <div className="h-[2.5vw] min-h-[30px] rounded bg-white border border-[#E7E5E4]"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-[0.5vw]">
                  <div className="flex items-center gap-[0.5vw]">
                    <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-[1.1vw] min-text-[16px]">light_mode</span>
                    <span className="text-[0.9vw] min-text-[13px] font-semibold">Modo Claro</span>
                  </div>
                  <span style={{ borderColor: colors.border }} className="w-[0.8vw] h-[0.8vw] min-w-[12px] min-h-[12px] rounded-full border flex items-center justify-center">
                    {currentMode === 'light' && <span style={{ backgroundColor: colors.primary }} className="w-full h-full rounded-full"></span>}
                  </span>
                </div>
              </button>

              <button onClick={() => setMode('dark')} style={{ backgroundColor: colors.cardGray, borderColor: currentMode === 'dark' ? colors.primary : colors.border }} className={`text-left p-[1vw] rounded-lg border-2 transition-colors flex flex-col gap-[0.8vw] ${currentMode === 'dark' ? 'border-2' : 'border-1'}`}>
                <div className="w-full h-[6vw] min-h-[80px] rounded-md bg-[#111110] border border-[#343230] p-[0.6vw] flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-[0.4vw]">
                      <span style={{ backgroundColor: colors.primary }} className="w-[0.6vw] h-[0.6vw] min-w-[8px] min-h-[8px] rounded-full"></span>
                      <span className="w-[2.5vw] min-w-[30px] h-[0.4vw] min-h-[4px] rounded-full bg-[#3E3C39]"></span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-[0.4vw]">
                    <div className="h-[2.5vw] min-h-[30px] rounded bg-[#1A1918] border border-[#343230]"></div>
                    <div className="h-[2.5vw] min-h-[30px] rounded bg-[#1A1918] border border-[#343230]"></div>
                    <div className="h-[2.5vw] min-h-[30px] rounded bg-[#1A1918] border border-[#343230]"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-[0.5vw]">
                  <div className="flex items-center gap-[0.5vw]">
                    <span style={{ color: colors.primary }} className="material-symbols-outlined text-[1.1vw] min-text-[16px]">dark_mode</span>
                    <span className="text-[0.9vw] min-text-[13px] font-semibold">Modo Oscuro</span>
                  </div>
                  <span style={{ borderColor: colors.border }} className="w-[0.8vw] h-[0.8vw] min-w-[12px] min-h-[12px] rounded-full border flex items-center justify-center">
                    {currentMode === 'dark' && <span style={{ backgroundColor: colors.primary }} className="w-full h-full rounded-full"></span>}
                  </span>
                </div>
              </button>

              <button onClick={() => setMode('light')} style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="text-left p-[1vw] rounded-lg border hover:border-gray-400 transition-colors flex flex-col gap-[0.8vw]">
                <div className="w-full h-[6vw] min-h-[80px] rounded-md border overflow-hidden grid grid-cols-2" style={{ borderColor: colors.border }}>
                  <div className="bg-[#F7F7F6] p-[0.6vw] flex flex-col justify-between border-r border-[#D6D3D1]"></div>
                  <div className="bg-[#111110] p-[0.6vw] flex flex-col justify-between"></div>
                </div>
                <div className="flex items-center justify-between gap-[0.5vw]">
                  <div className="flex items-center gap-[0.5vw]">
                    <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-[1.1vw] min-text-[16px]">contrast</span>
                    <span className="text-[0.9vw] min-text-[13px] font-semibold">Sistema</span>
                  </div>
                  <span style={{ borderColor: colors.border }} className="w-[0.8vw] h-[0.8vw] min-w-[12px] min-h-[12px] rounded-full border"></span>
                </div>
              </button>
            </div>
          </div>

          {/* Color de Acento */}
          <div style={{ borderColor: colors.border }} className="flex flex-col gap-[0.8vw] pt-[1vw] border-t">
            <div className="flex flex-col gap-[0.1vw]">
              <span style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px] font-medium">Color de acento</span>
              <span style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px]">Define el color principal para botones activos, indicadores y resaltados</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-[0.8vw]">
              <button onClick={() => setColor('corporate')} style={{ backgroundColor: currentColor === 'corporate' ? colors.cardGray : colors.cardWhite, borderColor: currentColor === 'corporate' ? '#008272' : colors.border }} className="flex items-center justify-between gap-[0.5vw] px-[1vw] py-[0.8vw] rounded-md border-2 transition-colors">
                <div className="flex items-center gap-[0.5vw]">
                  <span className="w-[1vw] h-[1vw] min-w-[16px] min-h-[16px] rounded-full bg-[#008272] shrink-0"></span>
                  <span className="text-[0.85vw] min-text-[13px] font-medium">Predeterminado</span>
                </div>
                {currentColor === 'corporate' && <span className="material-symbols-outlined text-[#008272] text-[1.1vw] min-text-[16px]">check_circle</span>}
              </button>

              <button onClick={() => setColor('minimal')} style={{ backgroundColor: currentColor === 'minimal' ? colors.cardGray : colors.cardWhite, borderColor: currentColor === 'minimal' ? '#BD081C' : colors.border }} className="flex items-center justify-between gap-[0.5vw] px-[1vw] py-[0.8vw] rounded-md border-2 transition-colors">
                <div className="flex items-center gap-[0.5vw]">
                  <span className="w-[1vw] h-[1vw] min-w-[16px] min-h-[16px] rounded-full bg-[#BD081C] shrink-0"></span>
                  <span className="text-[0.85vw] min-text-[13px] font-medium">Rojo</span>
                </div>
                {currentColor === 'minimal' && <span className="material-symbols-outlined text-[#BD081C] text-[1.1vw] min-text-[16px]">check_circle</span>}
              </button>

              <button onClick={() => setColor('green')} style={{ backgroundColor: currentColor === 'green' ? colors.cardGray : colors.cardWhite, borderColor: currentColor === 'green' ? '#519839' : colors.border }} className="flex items-center justify-between gap-[0.5vw] px-[1vw] py-[0.8vw] rounded-md border-2 transition-colors">
                <div className="flex items-center gap-[0.5vw]">
                  <span className="w-[1vw] h-[1vw] min-w-[16px] min-h-[16px] rounded-full bg-[#519839] shrink-0"></span>
                  <span className="text-[0.85vw] min-text-[13px] font-medium">Verde</span>
                </div>
                {currentColor === 'green' && <span className="material-symbols-outlined text-[#519839] text-[1.1vw] min-text-[16px]">check_circle</span>}
              </button>

              <button onClick={() => setColor('warm')} style={{ backgroundColor: currentColor === 'warm' ? colors.cardGray : colors.cardWhite, borderColor: currentColor === 'warm' ? '#FFB534' : colors.border }} className="flex items-center justify-between gap-[0.5vw] px-[1vw] py-[0.8vw] rounded-md border-2 transition-colors">
                <div className="flex items-center gap-[0.5vw]">
                  <span className="w-[1vw] h-[1vw] min-w-[16px] min-h-[16px] rounded-full bg-[#FFB534] shrink-0"></span>
                  <span className="text-[0.85vw] min-text-[13px] font-medium">Amarillo</span>
                </div>
                {currentColor === 'warm' && <span className="material-symbols-outlined text-[#FFB534] text-[1.1vw] min-text-[16px]">check_circle</span>}
              </button>
            </div>
          </div>

          {/* Nivel de Zoom */}
          <div style={{ borderColor: colors.border }} className="flex flex-col gap-[0.8vw] pt-[1vw] border-t">
            <div className="flex flex-col gap-[0.1vw]">
              <span style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px] font-medium">Nivel de Zoom</span>
              <span style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px]">Ajusta el tamaño general de la interfaz (como hacer zoom en el navegador)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[0.8vw]">
              <button onClick={() => setZoom('small')} style={{ backgroundColor: currentZoom === 'small' ? colors.cardGray : colors.cardWhite, borderColor: currentZoom === 'small' ? colors.primary : colors.border }} className="flex items-center justify-between gap-[0.5vw] px-[1vw] py-[0.8vw] rounded-md border-2 transition-colors">
                <div className="flex items-center gap-[0.5vw]">
                  <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]" style={{ color: colors.textMain }}>zoom_out</span>
                  <span className="text-[0.85vw] min-text-[13px] font-medium">Pequeño (85%)</span>
                </div>
                {currentZoom === 'small' && <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]" style={{ color: colors.primary }}>check_circle</span>}
              </button>

              <button onClick={() => setZoom('normal')} style={{ backgroundColor: currentZoom === 'normal' ? colors.cardGray : colors.cardWhite, borderColor: currentZoom === 'normal' ? colors.primary : colors.border }} className="flex items-center justify-between gap-[0.5vw] px-[1vw] py-[0.8vw] rounded-md border-2 transition-colors">
                <div className="flex items-center gap-[0.5vw]">
                  <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]" style={{ color: colors.textMain }}>zoom_in_map</span>
                  <span className="text-[0.85vw] min-text-[13px] font-medium">Normal (100%)</span>
                </div>
                {currentZoom === 'normal' && <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]" style={{ color: colors.primary }}>check_circle</span>}
              </button>

              <button onClick={() => setZoom('large')} style={{ backgroundColor: currentZoom === 'large' ? colors.cardGray : colors.cardWhite, borderColor: currentZoom === 'large' ? colors.primary : colors.border }} className="flex items-center justify-between gap-[0.5vw] px-[1vw] py-[0.8vw] rounded-md border-2 transition-colors">
                <div className="flex items-center gap-[0.5vw]">
                  <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]" style={{ color: colors.textMain }}>zoom_in</span>
                  <span className="text-[0.85vw] min-text-[13px] font-medium">Grande (115%)</span>
                </div>
                {currentZoom === 'large' && <span className="material-symbols-outlined text-[1.1vw] min-text-[16px]" style={{ color: colors.primary }}>check_circle</span>}
              </button>
            </div>
          </div>
        </article>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[1vw] items-stretch">
        <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="lg:col-span-6 border rounded-xl shadow-sm p-[1.5vw] flex flex-col justify-between gap-[1vw]">
          <div className="flex flex-col gap-[0.1vw]">
            <h2 className="text-[1.1vw] min-text-[16px] font-semibold">Preferencias del Sistema</h2>
            <p style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px]">Idioma de la interfaz, moneda base y formato regional</p>
          </div>

          <div className="flex flex-col gap-[1vw]">
            <div className="flex flex-col gap-[0.3vw]">
              <label style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px] font-medium">Idioma</label>
              <div className="relative">
                <select style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="appearance-none w-full pl-[1vw] pr-[2.5vw] py-[0.6vw] rounded-md border text-[0.85vw] min-text-[12px] focus:outline-none focus:border-blue-500">
                  <option>Español (Latinoamérica)</option>
                  <option>English (US)</option>
                  <option>Português (Brasil)</option>
                </select>
                <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-[1.1vw] min-text-[16px] pointer-events-none absolute right-[0.8vw] top-1/2 -translate-y-1/2">expand_more</span>
              </div>
            </div>

            <div className="flex flex-col gap-[0.3vw]">
              <label style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px] font-medium">Moneda</label>
              <div className="relative">
                <select style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="appearance-none w-full pl-[1vw] pr-[2.5vw] py-[0.6vw] rounded-md border text-[0.85vw] min-text-[12px] focus:outline-none focus:border-blue-500">
                  <option>S/ — Sol peruano</option>
                  <option>USD — Dólar estadounidense ($)</option>
                  <option>EUR — Euro (€)</option>
                </select>
                <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-[1.1vw] min-text-[16px] pointer-events-none absolute right-[0.8vw] top-1/2 -translate-y-1/2">expand_more</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-[0.3vw]">
              <label style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px] font-medium">Formato de fecha</label>
              <div className="relative">
                <select style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="appearance-none w-full pl-[1vw] pr-[2.5vw] py-[0.6vw] rounded-md border text-[0.85vw] min-text-[12px] focus:outline-none focus:border-blue-500">
                  <option>DD/MM/YYYY (03/12/2026)</option>
                  <option>MM/DD/YYYY (12/03/2026)</option>
                  <option>YYYY-MM-DD (2026-12-03)</option>
                </select>
                <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-[1.1vw] min-text-[16px] pointer-events-none absolute right-[0.8vw] top-1/2 -translate-y-1/2">expand_more</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end pt-[0.5vw]">
            <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="px-[1vw] py-[0.5vw] rounded-full text-[0.85vw] min-text-[13px] font-medium hover:opacity-90 transition-colors">
              Guardar cambios
            </button>
          </div>
        </article>

        <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="lg:col-span-6 border rounded-xl shadow-sm p-[1.5vw] flex flex-col justify-between gap-[1vw]">
          <div className="flex flex-col gap-[0.1vw]">
            <h2 className="text-[1.1vw] min-text-[16px] font-semibold">Privacidad y Datos</h2>
            <p style={{ color: colors.textMuted }} className="text-[0.75vw] min-text-[11px]">Diagnósticos de la aplicación, caché local y respaldo de datos</p>
          </div>

          <div className="flex flex-col gap-[0.8vw]">
            <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="p-[1vw] rounded-md border flex items-center justify-between gap-[1vw]">
              <div className="flex flex-col gap-[0.1vw]">
                <span className="text-[0.9vw] min-text-[13px] font-semibold">Análisis e informes de errores</span>
                <span style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px]">Enviar métricas anónimas de rendimiento y fallos</span>
              </div>
              <button style={{ backgroundColor: colors.primary }} className="relative inline-flex h-[1.2vw] min-h-[24px] w-[2.2vw] min-w-[44px] shrink-0 items-center rounded-full transition-colors">
                <span className="inline-block h-[0.8vw] min-h-[16px] w-[0.8vw] min-w-[16px] translate-x-[1.2vw] min-translate-x-[24px] rounded-full bg-white transition-transform"></span>
              </button>
            </div>

            <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="p-[1vw] rounded-md border flex flex-col sm:flex-row sm:items-center justify-between gap-[0.8vw]">
              <div className="flex flex-col gap-[0.1vw]">
                <span className="text-[0.9vw] min-text-[13px] font-semibold">Exportar datos del sistema</span>
                <span style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px]">Descarga una copia de tus preferencias y registros en JSON</span>
              </div>
              <button style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="flex items-center gap-[0.3vw] px-[0.8vw] py-[0.4vw] rounded-full border text-[0.75vw] min-text-[11px] font-medium hover:bg-black/5 shrink-0">
                <span className="material-symbols-outlined text-[1vw] min-text-[14px]">download</span>
                Exportar
              </button>
            </div>

            <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="p-[1vw] rounded-md border flex flex-col sm:flex-row sm:items-center justify-between gap-[0.8vw]">
              <div className="flex flex-col gap-[0.1vw]">
                <span className="text-[0.9vw] min-text-[13px] font-semibold">Caché local de la aplicación</span>
                <span style={{ color: colors.textMuted }} className="text-[0.7vw] min-text-[11px]">Libera archivos temporales almacenados · 42.8 MB</span>
              </div>
              <button style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="flex items-center gap-[0.3vw] px-[0.8vw] py-[0.4vw] rounded-full border text-[0.75vw] min-text-[11px] font-medium hover:bg-black/5 shrink-0">
                <span className="material-symbols-outlined text-[1vw] min-text-[14px]">delete_sweep</span>
                Limpiar
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end pt-[0.5vw]">
            <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="px-[1vw] py-[0.5vw] rounded-full text-[0.85vw] min-text-[13px] font-medium hover:opacity-90 transition-colors">
              Guardar cambios
            </button>
          </div>
        </article>
      </section>
    </div>
  )
}