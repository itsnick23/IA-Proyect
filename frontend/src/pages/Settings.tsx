import type { ThemeName } from '../config'
import { themes } from '../config'

interface SettingsProps {
  currentTheme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  colors: typeof themes['warm'];
  onBack: () => void;
}

export default function Settings({ currentTheme, setTheme, colors, onBack }: SettingsProps) {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            style={{ backgroundColor: colors.cardGray, color: colors.textMain }}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h1 style={{ color: colors.textMain }} className="text-2xl font-bold">Configuración</h1>
            <p style={{ color: colors.textMuted }} className="text-sm">Personaliza la apariencia de Contia AI</p>
          </div>
        </div>

        <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl p-6 shadow-sm">
          <h2 style={{ color: colors.textMain }} className="text-lg font-semibold mb-4">Temas de Color</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(Object.keys(themes) as ThemeName[]).map((themeKey) => {
              const t = themes[themeKey];
              const isActive = currentTheme === themeKey;
              return (
                <button
                  key={themeKey}
                  onClick={() => setTheme(themeKey)}
                  style={{ 
                    borderColor: isActive ? t.primary : colors.border,
                    backgroundColor: isActive ? t.cardGray : colors.cardWhite
                  }}
                  className="border-2 rounded-xl p-4 flex items-center justify-between text-left transition-all hover:scale-[1.02]"
                >
                  <div className="flex flex-col gap-1">
                    <span style={{ color: colors.textMain }} className="font-semibold">{t.name}</span>
                    <div className="flex gap-1 mt-2">
                      <div style={{ backgroundColor: t.primary }} className="w-4 h-4 rounded-full"></div>
                      <div style={{ backgroundColor: t.darkCard }} className="w-4 h-4 rounded-full"></div>
                      <div style={{ backgroundColor: t.bgMain }} className="w-4 h-4 rounded-full border border-gray-300"></div>
                    </div>
                  </div>
                  {isActive && (
                    <span style={{ color: t.primary }} className="material-symbols-outlined text-2xl">check_circle</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}