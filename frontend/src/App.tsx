import Sidebar from './components/Sidebar'
import Header from './components/Header'
import StatCard from './components/StatCard'
import { Wallet, Receipt, CheckCircle, Clock } from 'lucide-react'

function App() {
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-6 flex-1 overflow-auto">
          <h2 className="text-2xl font-bold mb-6">Resumen General</h2>
          
          {/* Grid de Tarjetas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard 
              title="Anticipos Activos" 
              value="S/ 45,000.00" 
              icon={<Wallet size={24} />} 
              trend="12% vs mes anterior"
              trendUp={true}
            />
            <StatCard 
              title="Gastos Aprobados" 
              value="S/ 12,350.50" 
              icon={<CheckCircle size={24} />} 
              trend="5% vs mes anterior"
              trendUp={true}
            />
            <StatCard 
              title="Gastos Pendientes" 
              value="S/ 3,200.00" 
              icon={<Clock size={24} />} 
              trend="8% vs mes anterior"
              trendUp={false}
            />
            <StatCard 
              title="Comprobantes" 
              value="142" 
              icon={<Receipt size={24} />} 
              trend="24 nuevos esta semana"
              trendUp={true}
            />
          </div>

          {/* Aquí irá una tabla o gráfico más adelante */}
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 flex items-center justify-center h-64">
            <p className="text-gray-500">Aquí irá el gráfico de gastos por categoría (próximamente)</p>
          </div>

        </main>
      </div>
    </div>
  )
}

export default App