import { themes } from '../config'

interface RendicionesProps {
  colors: typeof themes['corporate']['light'];
}

export default function Rendiciones({ colors }: RendicionesProps) {
  const rendiciones = [
    { id: 'RND-315', titulo: 'Visita Monterrey Q4 · Anticipo ADV-2048', fecha: 'Hoy, 10:15 AM · 4 gastos', monto: '$1,200.00', detalleMonto: 'de $2,500.00 anticipo', estado: 'Borrador en curso', tipo: 'borrador' },
    { id: 'RND-312', titulo: 'Cumbre Financiera CDMX', fecha: 'Enviada el 03 Dic 2026 · 6 comprobantes', monto: '$1,650.00', detalleMonto: '', estado: 'En revisión', tipo: 'revision' },
    { id: 'RND-308', titulo: 'Inspección Planta Querétaro', fecha: 'Aprobada el 28 Nov 2026 · 3 comprobantes', monto: '$320.00', detalleMonto: '', estado: 'Aprobada', tipo: 'aprobada' },
  ]

  const gastosListos = [
    { titulo: 'Vuelo Aeroméxico GDL', detalle: '01 Dic · CMP-444', monto: '$418.00' },
    { titulo: 'Suscripción Notion Plus', detalle: '03 Dic · CMP-443', monto: '$120.00' },
    { titulo: 'Almuerzo La Nacional', detalle: '02 Dic · CMP-446', monto: '$94.50' },
  ]

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-[1vw] py-[1vw] flex flex-col gap-[1.5vw]">
      
      {/* Encabezado */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-[1vw] px-[0.5vw]">
        <div className="flex flex-col gap-[0.2vw]">
          <h1 className="text-2xl font-semibold">Rendiciones</h1>
          <p style={{ color: colors.textMuted }} className="text-sm">
            Crea nuevas rendiciones, agrupa tus gastos con comprobante y revisa el estado de tus envíos
          </p>
        </div>

        <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="inline-flex items-center justify-center gap-[0.5vw] px-5 py-2 rounded-full hover:opacity-90 transition-colors self-start md:self-auto shrink-0">
          <span className="material-symbols-outlined text-lg">add</span>
          <span className="text-sm font-medium">Crear rendición</span>
        </button>
      </header>

      {/* Filtros */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="inline-flex items-center gap-1 p-1 rounded-full border">
          <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">Todas (4)</button>
          <button style={{ color: colors.textMuted }} className="px-4 py-1.5 rounded-full text-sm font-medium hover:text-black whitespace-nowrap">Borradores (1)</button>
          <button style={{ color: colors.textMuted }} className="px-4 py-1.5 rounded-full text-sm font-medium hover:text-black whitespace-nowrap">En revisión (2)</button>
          <button style={{ color: colors.textMuted }} className="px-4 py-1.5 rounded-full text-sm font-medium hover:text-black whitespace-nowrap">Aprobadas (1)</button>
        </div>
        <span style={{ color: colors.textMuted }} className="text-sm font-mono">Cierre contable: 18 Dic 2026</span>
      </div>

      {/* Layout de 2 columnas */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[1.5vw] items-start">

        {/* Columna Izquierda (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-[1vw]">
          {rendiciones.map((rendicion) => (
            <article 
              key={rendicion.id} 
              style={{ 
                backgroundColor: colors.cardWhite, 
                borderColor: rendicion.tipo === 'borrador' ? colors.primary : colors.border,
                borderWidth: rendicion.tipo === 'borrador' ? '2px' : '1px'
              }} 
              className="rounded-xl shadow-sm p-5 flex flex-col gap-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2.5">
                    <span style={{ color: colors.primary }} className="text-sm font-mono">{rendicion.id}</span>
                    <span 
                      style={{ 
                        backgroundColor: rendicion.tipo === 'borrador' ? colors.warning : rendicion.tipo === 'revision' ? colors.warning : '#DCFCE7', 
                        color: rendicion.tipo === 'borrador' ? colors.warningText : rendicion.tipo === 'revision' ? colors.warningText : '#14532D' 
                      }} 
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    >
                      {rendicion.estado}
                    </span>
                  </div>
                  <h2 className="text-lg font-semibold">{rendicion.titulo}</h2>
                  <span style={{ color: colors.textMuted }} className="text-sm">{rendicion.fecha}</span>
                </div>
                <div className="flex flex-col sm:items-end">
                  <span className="text-xl font-semibold tabular-nums">{rendicion.monto}</span>
                  {rendicion.detalleMonto && <span style={{ color: colors.textMuted }} className="text-xs">{rendicion.detalleMonto}</span>}
                </div>
              </div>

              {/* Solo mostramos los botones en el borrador */}
              {rendicion.tipo === 'borrador' && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t" style={{ borderColor: colors.border }}>
                  <span style={{ color: colors.textMuted }} className="text-sm flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base" style={{ color: colors.primary }}>verified</span>
                    4 de 4 comprobantes validados
                  </span>
                  <div className="flex items-center gap-2.5">
                    <button style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="px-4 py-2 rounded-full border text-sm font-medium hover:bg-black/5 transition-colors">
                      Continuar editando
                    </button>
                    <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-colors">
                      Enviar rendición
                    </button>
                  </div>
                </div>
              )}

              {/* Botón para las otras rendiciones */}
              {rendicion.tipo !== 'borrador' && (
                <div className="flex justify-end pt-2">
                  <button style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="px-4 py-1.5 rounded-full border text-sm font-medium hover:bg-black/5 transition-colors">
                    Ver lo que incluye
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* Columna Derecha (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-[1vw]">
          
          {/* Tarjeta para crear rendición */}
          <article style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="rounded-xl shadow-sm p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span style={{ backgroundColor: 'rgba(0,0,0,0.15)' }} className="w-10 h-10 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">note_add</span>
              </span>
              <span style={{ backgroundColor: 'rgba(0,0,0,0.15)' }} className="text-xs font-mono px-2.5 py-0.5 rounded-full">3 disponibles</span>
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold">¿Listo para armar una nueva rendición?</h2>
              <p className="text-sm opacity-90">
                Tienes 3 gastos aprobados con comprobante por <strong>$632.50</strong> que aún no forman parte de ninguna rendición.
              </p>
            </div>
            <button className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-medium hover:bg-gray-100 transition-colors mt-2">
              <span className="material-symbols-outlined text-lg">add_circle</span>
              <span>Crear nueva rendición</span>
            </button>
          </article>

          {/* Gastos listos para rendir */}
          <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold">Gastos listos para rendir</h2>
              <span style={{ color: colors.primary }} className="text-sm font-mono tabular-nums">$632.50</span>
            </div>

            <div className="flex flex-col gap-3">
              {gastosListos.map((gasto, i) => (
                <div key={i} style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="p-4 rounded-lg border flex items-center justify-between gap-3">
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold truncate">{gasto.titulo}</span>
                    <span style={{ color: colors.textMuted }} className="text-xs">{gasto.detalle}</span>
                  </div>
                  <span className="text-sm font-mono font-medium tabular-nums shrink-0">{gasto.monto}</span>
                </div>
              ))}
            </div>
          </article>

        </div>

      </section>

    </div>
  )
}