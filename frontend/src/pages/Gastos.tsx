import { themes } from '../config'

interface GastosProps {
  colors: typeof themes['corporate']['light'];
}

export default function Gastos({ colors }: GastosProps) {
  const gastos = [
    { fecha: '04 Dic 2026', categoria: 'Viajes', titulo: 'Hotel Marriott Monterrey · 2 noches', detalle: 'Comprobante CMP-448 adjunto', monto: '$540.00', estado: 'Aprobado' },
    { fecha: '03 Dic 2026', categoria: 'Software', titulo: 'Suscripción mensual Notion Plus · Equipo', detalle: 'Renovación automática corporativa', monto: '$120.00', estado: 'Pendiente' },
    { fecha: '02 Dic 2026', categoria: 'Alimentación', titulo: 'Almuerzo de trabajo con cliente regional', detalle: 'Restaurante La Nacional · 3 asistentes', monto: '$94.50', estado: 'Aprobado' },
    { fecha: '01 Dic 2026', categoria: 'Viajes', titulo: 'Vuelo redondo CDMX – Guadalajara', detalle: 'Aeroméxico · Tarifa flexible', monto: '$418.00', estado: 'Pendiente' },
    { fecha: '29 Nov 2026', categoria: 'Alimentación', titulo: 'Consumo fuera de horario laboral', detalle: 'Excede tope diario de política de viáticos', monto: '$145.00', estado: 'Rechazado' },
    { fecha: '27 Nov 2026', categoria: 'Transporte', titulo: 'Traslados aeropuerto y casetas', detalle: 'Facturado con XML validado', monto: '$68.20', estado: 'Aprobado' },
  ]

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-[1vw] py-[1vw] flex flex-col gap-[1.5vw]">
      
      {/* Encabezado */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-[1vw] px-[0.5vw]">
        <div className="flex flex-col gap-[0.2vw]">
          <h1 className="text-2xl font-semibold">Gastos</h1>
          <p style={{ color: colors.textMuted }} className="text-sm">
            Registro detallado de gastos recientes, categorías y estado de aprobación
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[0.6vw]">
          <button style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="inline-flex items-center justify-center gap-[0.5vw] px-4 py-2 rounded-full border hover:bg-black/5 transition-colors">
            <span className="material-symbols-outlined text-lg">download</span>
            <span className="text-sm font-medium">Exportar CSV</span>
          </button>
          <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="inline-flex items-center justify-center gap-[0.5vw] px-5 py-2 rounded-full hover:opacity-90 transition-colors">
            <span className="material-symbols-outlined text-lg">add</span>
            <span className="text-sm font-medium">Agregar Gasto</span>
          </button>
        </div>
      </header>

      {/* Tabla de gastos */}
      <section style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-6 flex flex-col gap-6">
        
        {/* Filtros */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full sm:w-72">
            <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-lg pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">search</span>
            <input 
              type="search" 
              placeholder="Buscar por descripción o comercio..." 
              style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} 
              className="w-full pl-10 pr-4 py-2 rounded-full border text-sm focus:outline-none focus:border-blue-500" 
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <select style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="appearance-none pl-4 pr-9 py-2 rounded-full border text-sm focus:outline-none focus:border-blue-500">
                <option>Todas las categorías</option>
                <option>Viajes</option>
                <option>Alimentación</option>
                <option>Software</option>
                <option>Transporte</option>
              </select>
              <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-lg pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">expand_more</span>
            </div>

            <div className="relative">
              <select style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="appearance-none pl-4 pr-9 py-2 rounded-full border text-sm focus:outline-none focus:border-blue-500">
                <option>Todos los estados</option>
                <option>Aprobado</option>
                <option>Pendiente</option>
                <option>Rechazado</option>
              </select>
              <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-lg pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">expand_more</span>
            </div>
          </div>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr style={{ borderColor: colors.border }} className="border-b">
                <th className="py-4 pr-4 text-sm font-medium" style={{ color: colors.textMuted }}>Fecha</th>
                <th className="py-4 px-4 text-sm font-medium" style={{ color: colors.textMuted }}>Categoría</th>
                <th className="py-4 px-4 text-sm font-medium" style={{ color: colors.textMuted }}>Descripción</th>
                <th className="py-4 px-4 text-sm font-medium text-right" style={{ color: colors.textMuted }}>Monto</th>
                <th className="py-4 pl-4 text-sm font-medium text-right" style={{ color: colors.textMuted }}>Estado</th>
              </tr>
            </thead>
            <tbody>
              {gastos.map((gasto, index) => (
                <tr 
                  key={index} 
                  style={{ borderColor: colors.border }} 
                  className="hover:bg-black/5 transition-colors border-b"
                >
                  <td style={{ color: colors.textMuted }} className="py-4 pr-4 font-mono text-xs whitespace-nowrap">{gasto.fecha}</td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="inline-flex items-center px-2.5 py-0.5 rounded-full border text-xs font-medium">
                      {gasto.categoria}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold" style={{ color: colors.textMain }}>{gasto.titulo}</span>
                      <span style={{ color: colors.textMuted }} className="text-xs">{gasto.detalle}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-sm text-right tabular-nums whitespace-nowrap" style={{ color: colors.textMain }}>{gasto.monto}</td>
                  <td className="py-4 pl-4 text-right whitespace-nowrap">
                    <span 
                      style={{ 
                        backgroundColor: gasto.estado === 'Aprobado' ? '#14532D' : gasto.estado === 'Pendiente' ? '#422006' : '#450A0A', 
                        color: gasto.estado === 'Aprobado' ? '#DCFCE7' : gasto.estado === 'Pendiente' ? '#FDE68A' : '#FECACA' 
                      }} 
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    >
                      {gasto.estado}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  )
}