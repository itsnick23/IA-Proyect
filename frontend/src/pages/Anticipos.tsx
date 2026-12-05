import { themes } from '../config'

interface AnticiposProps {
  colors: typeof themes['corporate']['light'];
}

export default function Anticipos({ colors }: AnticiposProps) {
  const personas = [
    { iniciales: 'MJ', nombre: 'María José', entregas: '3 entregas', fecha: '01 Dic', monto: '$1,950.00', gastado: '$2,500.00', porcentaje: '78%', activo: true },
    { iniciales: 'CM', nombre: 'Carlos Mendoza', entregas: '2 entregas', fecha: '28 Nov', monto: '$810.00', gastado: '$1,800.00', porcentaje: '45%', activo: false },
    { iniciales: 'SV', nombre: 'Sofía Valdivia', entregas: '2 entregas', fecha: '25 Nov', monto: '$1,200.00', gastado: '$1,200.00', porcentaje: '100%', activo: false },
    { iniciales: 'DP', nombre: 'Diego Paredes', entregas: '1 entrega', fecha: '22 Nov', monto: '$608.00', gastado: '$950.00', porcentaje: '64%', activo: false },
  ]

  const historialMariaJose = [
    { fecha: '01 Dic 2026', titulo: 'Viaje de auditoría Monterrey Q4', motivo: 'Cobertura de vuelos redondos, 2 noches de hotel y traslados locales para revisión de inventario anual.', monto: '+$1,200.00', gastado: '$980.00', estado: 'Con respaldo' },
    { fecha: '18 Nov 2026', titulo: 'Materiales y viáticos taller Guadalajara', motivo: 'Compra de insumos de capacitación presencial y alimentación del equipo regional durante dos días.', monto: '+$800.00', gastado: '$620.00', estado: 'Con respaldo' },
    { fecha: '04 Nov 2026', titulo: 'Fondo fijo de movilidad mensual', motivo: 'Pago de taxis, casetas y estacionamientos en visitas programadas a clientes de la zona centro.', monto: '+$500.00', gastado: '$350.00', estado: 'En curso' },
  ]

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-[1vw] py-[1vw] flex flex-col gap-[1.5vw]">
      
      {/* Encabezado */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-[1vw] px-[0.5vw]">
        <div className="flex flex-col gap-[0.2vw]">
          <h1 className="text-2xl font-semibold">Anticipos</h1>
          <p style={{ color: colors.textMuted }} className="text-sm">
            Añade a las personas a quienes entregas dinero, controla cuánto han gastado y consulta su historial
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="relative w-full sm:w-48 md:w-56">
            <span style={{ color: colors.textMuted }} className="material-symbols-outlined text-lg pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2">search</span>
            <input 
              type="search" 
              placeholder="Buscar persona..." 
              style={{ backgroundColor: colors.cardWhite, borderColor: colors.border, color: colors.textMain }} 
              className="w-full pl-10 pr-4 py-2 rounded-full border text-sm focus:outline-none focus:border-blue-500" 
            />
          </div>
          <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full hover:opacity-90 transition-colors whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-base">person_add</span>
            <span className="text-sm font-medium">Añadir persona</span>
          </button>
        </div>
      </header>

      {/* Layout de 2 columnas */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-[1.5vw] items-start">
        
        {/* Columna Izquierda: Lista de Personas */}
        <div className="lg:col-span-5 flex flex-col gap-[1vw]">
          <div className="flex items-center justify-between px-1">
            <h2 style={{ color: colors.textMuted }} className="text-sm font-medium">Personas registradas (4)</h2>
            <span style={{ color: colors.textMuted }} className="text-xs font-mono">Total: $6,450.00</span>
          </div>

          {personas.map((persona, idx) => (
            <button 
              key={idx} 
              style={{ 
                backgroundColor: colors.cardWhite, 
                borderColor: persona.activo ? colors.primary : colors.border,
                borderWidth: persona.activo ? '2px' : '1px'
              }} 
              className="text-left w-full rounded-xl shadow-sm p-5 flex flex-col gap-4 transition-colors hover:border-gray-400"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div 
                    style={{ backgroundColor: persona.activo ? colors.primary : colors.cardGray, color: persona.activo ? colors.primaryText : colors.textMain }} 
                    className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm shrink-0"
                  >
                    {persona.iniciales}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-semibold truncate">{persona.nombre}</span>
                    <span style={{ color: colors.textMuted }} className="text-xs truncate">{persona.entregas} · Última {persona.fecha}</span>
                  </div>
                </div>
                <span className="text-sm font-mono font-medium tabular-nums shrink-0">{persona.monto}</span>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span style={{ color: colors.textMuted }} className="text-xs">Gastado de {persona.gastado} entregados</span>
                  <span style={{ color: colors.primary }} className="text-xs font-mono tabular-nums">{persona.porcentaje}</span>
                </div>
                <div style={{ backgroundColor: colors.cardGray }} className="w-full h-1.5 rounded-full overflow-hidden">
                  <div style={{ width: persona.porcentaje, backgroundColor: colors.primary }} className="h-full rounded-full"></div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Columna Derecha: Detalle de la Persona Seleccionada */}
        <div className="lg:col-span-7 flex flex-col gap-[1.5vw]">
          
          {/* Tarjeta de Resumen (María José) */}
          <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-6 flex flex-col gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="w-12 h-12 rounded-full flex items-center justify-center font-semibold text-lg shrink-0">MJ</div>
                <div className="flex flex-col gap-0.5">
                  <h2 className="text-xl font-semibold">María José</h2>
                  <span style={{ color: colors.textMuted }} className="text-sm">Consultora de Campo · 3 entregas registradas</span>
                </div>
              </div>
              <button style={{ backgroundColor: colors.primary, color: colors.primaryText }} className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-colors self-start sm:self-auto shrink-0">
                <span className="material-symbols-outlined text-base">payments</span>
                <span>Dar dinero</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t" style={{ borderColor: colors.border }}>
              <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="p-4 rounded-lg border flex flex-col gap-1">
                <span style={{ color: colors.textMuted }} className="text-xs font-medium">Dinero entregado</span>
                <span className="text-xl font-semibold tabular-nums">$2,500.00</span>
              </div>
              <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="p-4 rounded-lg border flex flex-col gap-1">
                <span style={{ color: colors.textMuted }} className="text-xs font-medium">Total gastado</span>
                <span className="text-xl font-semibold tabular-nums">$1,950.00</span>
              </div>
              <div style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="p-4 rounded-lg border flex flex-col gap-1">
                <span style={{ color: colors.textMuted }} className="text-xs font-medium">Saldo restante</span>
                <span style={{ color: colors.primary }} className="text-xl font-semibold tabular-nums">$550.00</span>
              </div>
            </div>
          </article>

          {/* Historial de Entregas */}
          <article style={{ backgroundColor: colors.cardWhite, borderColor: colors.border }} className="border rounded-xl shadow-sm p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <h3 className="text-lg font-semibold">Historial de entregas · María José</h3>
                <p style={{ color: colors.textMuted }} className="text-sm">Detalle de cada monto entregado, para qué se usó y el motivo</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {historialMariaJose.map((item, i) => (
                <div key={i} style={{ backgroundColor: colors.cardGray, borderColor: colors.border }} className="p-4 rounded-lg border flex flex-col gap-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span style={{ color: colors.primary }} className="text-xs font-mono">{item.fecha}</span>
                      <span className="text-sm font-semibold">{item.titulo}</span>
                    </div>
                    <span className="text-sm font-mono font-medium tabular-nums">{item.monto}</span>
                  </div>
                  <p style={{ color: colors.textMuted }} className="text-sm">
                    <strong style={{ color: colors.textMain }} className="font-medium">Motivo:</strong> {item.motivo}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: colors.border }}>
                    <span style={{ color: colors.textMuted }} className="text-sm">Gastado de esta entrega: <strong style={{ color: colors.textMain }} className="font-mono">{item.gastado}</strong></span>
                    <span 
                      style={{ 
                        backgroundColor: item.estado === 'Con respaldo' ? '#DCFCE7' : colors.warning, 
                        color: item.estado === 'Con respaldo' ? '#14532D' : colors.warningText 
                      }} 
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                    >
                      {item.estado}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}