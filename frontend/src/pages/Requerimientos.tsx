import { themes } from '../config'

interface RequerimientosProps {
  colors: typeof themes['corporate']['light'];
}

export default function Requerimientos({ colors }: RequerimientosProps) {
  const solicitudes = [
    { id: 'REQ-904', titulo: 'Nueva licencia de software · Figma Enterprise', detalle: 'Equipo de Diseño UX', solicitante: 'Elena Rostova', fecha: '04 Dic 2026', estado: 'Pendiente' },
    { id: 'REQ-901', titulo: 'Suministros de oficina · Papel y tóner Q4', detalle: 'Administración Central', solicitante: 'Carlos Mendoza', fecha: '03 Dic 2026', estado: 'Aprobado' },
    { id: 'REQ-898', titulo: 'Renovación suscripción Adobe Creative Cloud', detalle: 'Marketing y Comunicación', solicitante: 'Sofía Valdivia', fecha: '02 Dic 2026', estado: 'Pendiente' },
    { id: 'REQ-895', titulo: 'Equipamiento ergonómico para nuevo ingreso', detalle: 'Ingeniería de Producto', solicitante: 'Diego Paredes', fecha: '30 Nov 2026', estado: 'Aprobado' },
    { id: 'REQ-890', titulo: 'Certificado SSL y dominio anual', detalle: 'Infraestructura TI', solicitante: 'Lucía Fernández', fecha: '28 Nov 2026', estado: 'Aprobado' },
  ]

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-[1vw] py-[1vw] flex flex-col gap-[1.5vw]">
      
      {/* Encabezado */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-[1vw] px-[0.5vw]">
        <div className="flex flex-col gap-[0.2vw]">
          <h1 className="text-2xl font-semibold">Requerimientos</h1>
          <p style={{ color: colors.textMuted }} className="text-sm">
            Gestiona solicitudes internas de licencias, suministros, equipamiento y autorizaciones
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[0.6vw]">
          <button style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="inline-flex items-center justify-center gap-[0.5vw] px-4 py-2 rounded-full border hover:bg-black/5 transition-colors">
            <span className="material-symbols-outlined text-lg">filter_list</span>
            <span className="text-sm font-medium">Filtrar</span>
          </button>
          <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="inline-flex items-center justify-center gap-[0.5vw] px-5 py-2 rounded-full hover:opacity-90 transition-colors">
            <span className="material-symbols-outlined text-lg">add</span>
            <span className="text-sm font-medium">Nuevo requerimiento</span>
          </button>
        </div>
      </header>

      {/* Tarjetas de resumen */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-[1vw]">
        <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-5 flex flex-col gap-1">
          <span style={{ color: colors.textMuted }} className="text-sm font-medium">Total de solicitudes</span>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-semibold tabular-nums">18</p>
            <span style={{ color: colors.textMuted }} className="text-xs">Este mes</span>
          </div>
        </article>

        <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-5 flex flex-col gap-1">
          <span style={{ color: colors.textMuted }} className="text-sm font-medium">Pendientes de revisión</span>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-semibold tabular-nums">5</p>
            <span style={{ backgroundColor: colors.warning, color: colors.warningText }} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">En cola</span>
          </div>
        </article>

        <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-5 flex flex-col gap-1">
          <span style={{ color: colors.textMuted }} className="text-sm font-medium">Aprobadas</span>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl font-semibold tabular-nums">13</p>
            <span style={{ backgroundColor: '#DCFCE7', color: '#14532D' }} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">72% del total</span>
          </div>
        </article>
      </section>

      {/* Tabla de requerimientos */}
      <section style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-6 flex flex-col gap-6">
        
        {/* Filtros y búsqueda */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[1vw]">
          <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="inline-flex items-center gap-1 p-1 rounded-full border self-start">
            <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">Todos (18)</button>
            <button style={{ color: colors.textMuted }} className="px-4 py-1.5 rounded-full text-sm font-medium hover:text-black whitespace-nowrap">Pendientes (5)</button>
            <button style={{ color: colors.textMuted }} className="px-4 py-1.5 rounded-full text-sm font-medium hover:text-black whitespace-nowrap">Aprobados (13)</button>
          </div>

          <div className="relative w-full sm:w-72">
            <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-lg pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">search</span>
            <input 
              type="search" 
              placeholder="Buscar solicitud o solicitante..." 
              style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} 
              className="w-full pl-10 pr-4 py-2 rounded-full border text-sm focus:outline-none focus:border-blue-500" 
            />
          </div>
        </div>

        {/* Tabla */}
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr style={{ borderColor: colors.border }} className="border-b">
                <th className="py-4 pr-4 text-sm font-medium" style={{ color: colors.textMuted }}>Solicitud</th>
                <th className="py-4 px-4 text-sm font-medium" style={{ color: colors.textMuted }}>Solicitante</th>
                <th className="py-4 px-4 text-sm font-medium" style={{ color: colors.textMuted }}>Fecha</th>
                <th className="py-4 px-4 text-sm font-medium" style={{ color: colors.textMuted }}>Estado</th>
                <th className="py-4 pl-4 text-sm font-medium text-right" style={{ color: colors.textMuted }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((req) => (
                <tr 
                  key={req.id} 
                  style={{ borderColor: colors.border }} 
                  className="hover:bg-black/5 transition-colors border-b"
                >
                  <td className="py-4 pr-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-semibold" style={{ color: colors.textMain }}>{req.titulo}</span>
                      <span style={{ color: colors.textMuted }} className="text-xs">{req.id} · {req.detalle}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm whitespace-nowrap" style={{ color: colors.textMain }}>{req.solicitante}</td>
                  <td className="py-4 px-4 font-mono text-xs whitespace-nowrap" style={{ color: colors.textMuted }}>{req.fecha}</td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span 
                      style={{ 
                        backgroundColor: req.estado === 'Aprobado' ? '#14532D' : '#422006', 
                        color: req.estado === 'Aprobado' ? '#DCFCE7' : '#FDE68A' 
                      }} 
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    >
                      {req.estado}
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-right whitespace-nowrap">
                    <button style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="px-4 py-1.5 rounded-full border text-xs font-medium hover:bg-black/5 transition-colors">
                      Ver detalles
                    </button>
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