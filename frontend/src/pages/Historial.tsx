import { themes } from '../config'

interface HistorialProps {
  colors: typeof themes['corporate']['light'];
}

export default function Historial({ colors }: HistorialProps) {
  const registros = [
    { folio: 'RND-312', tipo: 'Rendición', concepto: 'Rendición Visita Monterrey Q4', detalle: '6 comprobantes · Hospedaje, vuelos y viáticos', fecha: '04 Dic 2026', monto: '$1,840.00', estado: 'Liquidada' },
    { folio: 'REQ-901', tipo: 'Requerimiento', concepto: 'Suministros de oficina · Papel y tóner Q4', detalle: 'Administración Central · Orden cerrada', fecha: '18 Nov 2026', monto: '$640.00', estado: 'Aprobado' },
    { folio: 'RND-284', tipo: 'Rendición', concepto: 'Cumbre Financiera CDMX · Q3', detalle: '8 comprobantes · Inscripción y estadía', fecha: '12 Sep 2026', monto: '$2,450.00', estado: 'Liquidada' },
    { folio: 'REQ-742', tipo: 'Requerimiento', concepto: 'Licencias anuales de software corporativo', detalle: 'Infraestructura y Diseño · Renovación anual', fecha: '22 Jun 2026', monto: '$3,120.00', estado: 'Aprobado' },
    { folio: 'RND-219', tipo: 'Rendición', concepto: 'Auditoría Regional Guadalajara · Q1', detalle: '5 comprobantes · Transporte y alimentación', fecha: '14 Feb 2026', monto: '$1,490.00', estado: 'Liquidada' },
  ]

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-[1vw] py-[1vw] flex flex-col gap-[1.5vw]">
      
      {/* Encabezado */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-[1vw] px-[0.5vw]">
        <div className="flex flex-col gap-[0.2vw]">
          <h1 className="text-2xl font-semibold">Historial</h1>
          <p style={{ color: colors.textMuted }} className="text-sm">
            Registro anual de rendiciones y requerimientos para consultar todos los gastos del ejercicio
          </p>
        </div>

        <div className="flex flex-wrap md:flex-nowrap items-center gap-[0.6vw] shrink-0">
          <div className="relative shrink-0">
            <select style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="appearance-none pl-4 pr-9 py-2.5 rounded-full border text-sm focus:outline-none focus:border-blue-500">
              <option>Año 2026</option>
              <option>Año 2025</option>
              <option>Año 2024</option>
            </select>
            <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-lg pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">expand_more</span>
          </div>

          <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="inline-flex items-center justify-center gap-[0.5vw] px-5 py-2.5 rounded-full hover:opacity-90 transition-colors whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-lg">download</span>
            <span className="text-sm font-medium">Exportar reporte anual</span>
          </button>
        </div>
      </header>

      {/* Tarjetas de resumen anual */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-[1vw]">
        <article style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="rounded-xl shadow-sm p-6 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium opacity-90">Total gastos del año</span>
            <span style={{ backgroundColor: 'rgba(0,0,0,0.15)' }} className="text-xs font-mono px-2.5 py-0.5 rounded-full">2026</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="text-2xl font-semibold tabular-nums">$42,680.50</p>
            <span className="text-xs opacity-90">Acumulado de Ene – Dic 2026</span>
          </div>
        </article>

        <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-6 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span style={{ color: colors.textMuted }} className="text-sm font-medium">Rendiciones del año</span>
            <span style={{ backgroundColor: '#DCFCE7', color: '#14532D' }} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">24 cerradas</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="text-2xl font-semibold tabular-nums">$31,420.00</p>
            <span style={{ color: colors.textMuted }} className="text-xs">Gastos liquidados con comprobante</span>
          </div>
        </article>

        <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-6 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span style={{ color: colors.textMuted }} className="text-sm font-medium">Requerimientos</span>
            <span style={{ backgroundColor: colors.cardGray, color: colors.textMuted }} className="text-xs font-mono px-2.5 py-0.5 rounded-full">38 aprobados</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="text-2xl font-semibold tabular-nums">$11,260.50</p>
            <span style={{ color: colors.textMuted }} className="text-xs">Solicitudes ejecutadas en el ejercicio</span>
          </div>
        </article>
      </section>

      {/* Tabla de historial */}
      <section style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-6 flex flex-col gap-6">
        
        {/* Filtros */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-[1vw]">
          <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="inline-flex items-center gap-1 p-1 rounded-full border self-start">
            <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">Todos (62)</button>
            <button style={{ color: colors.textMuted }} className="px-4 py-1.5 rounded-full text-sm font-medium hover:text-black whitespace-nowrap">Rendiciones (24)</button>
            <button style={{ color: colors.textMuted }} className="px-4 py-1.5 rounded-full text-sm font-medium hover:text-black whitespace-nowrap">Requerimientos (38)</button>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative w-full sm:w-60">
              <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-lg pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">search</span>
              <input 
                type="search" 
                placeholder="Buscar folio o concepto..." 
                style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} 
                className="w-full pl-10 pr-4 py-2 rounded-full border text-sm focus:outline-none focus:border-blue-500" 
              />
            </div>
            <div className="relative">
              <select style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} className="appearance-none w-full sm:w-auto pl-4 pr-9 py-2 rounded-full border text-sm focus:outline-none focus:border-blue-500">
                <option>Todo el año (Ene – Dic)</option>
                <option>Q4 · Oct – Dic</option>
                <option>Q3 · Jul – Sep</option>
                <option>Q2 · Abr – Jun</option>
                <option>Q1 · Ene – Mar</option>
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
                <th className="py-4 pr-4 text-sm font-medium" style={{ color: colors.textMuted }}>Folio</th>
                <th className="py-4 px-4 text-sm font-medium" style={{ color: colors.textMuted }}>Tipo</th>
                <th className="py-4 px-4 text-sm font-medium" style={{ color: colors.textMuted }}>Concepto</th>
                <th className="py-4 px-4 text-sm font-medium" style={{ color: colors.textMuted }}>Fecha</th>
                <th className="py-4 px-4 text-sm font-medium text-right" style={{ color: colors.textMuted }}>Gasto total</th>
                <th className="py-4 px-4 text-sm font-medium" style={{ color: colors.textMuted }}>Estado</th>
                <th className="py-4 pl-4 text-sm font-medium text-right" style={{ color: colors.textMuted }}>Detalle</th>
              </tr>
            </thead>
            <tbody>
              {registros.map((reg) => (
                <tr 
                  key={reg.folio} 
                  style={{ borderColor: colors.border }} 
                  className="hover:bg-black/5 transition-colors border-b"
                >
                  <td className="py-4 pr-4 font-mono text-xs" style={{ color: colors.textMuted }}>{reg.folio}</td>
                  <td className="py-4 px-4">
                    <span style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: reg.tipo === 'Rendición' ? colors.primary : colors.textMain }} className="inline-flex items-center px-2.5 py-0.5 rounded-full border text-xs font-medium">
                      {reg.tipo}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold" style={{ color: colors.textMain }}>{reg.concepto}</span>
                      <span style={{ color: colors.textMuted }} className="text-xs">{reg.detalle}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs whitespace-nowrap" style={{ color: colors.textMuted }}>{reg.fecha}</td>
                  <td className="py-4 px-4 font-mono text-sm text-right tabular-nums" style={{ color: colors.textMain }}>{reg.monto}</td>
                  <td className="py-4 px-4">
                    <span style={{ backgroundColor: reg.estado === 'Liquidada' ? '#14532D' : '#DCFCE7', color: reg.estado === 'Liquidada' ? '#DCFCE7' : '#14532D' }} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                      {reg.estado}
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <button type="button" style={{ backgroundColor: colors.cardGray, borderColor: colors.border, color: colors.textMain }} className="px-4 py-1.5 rounded-full border text-xs font-medium hover:bg-black/5 transition-colors">
                      Ver gastos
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