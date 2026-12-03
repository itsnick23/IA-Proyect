import { LayoutDashboard, Wallet, Receipt, FileText, Users } from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-950 text-white min-h-screen flex flex-col border-r border-gray-800">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-800">
        <h1 className="text-xl font-bold text-blue-500">ContaFlow AI</h1>
      </div>

      {/* Navegación */}
      <nav className="flex-1 py-4">
        <ul className="space-y-2 px-3">
          <li>
            <a href="#" className="flex items-center gap-3 px-3 py-2 bg-blue-600/10 text-blue-400 rounded-md transition-colors">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition-colors">
              <Wallet size={20} />
              <span>Anticipos</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition-colors">
              <Receipt size={20} />
              <span>Gastos</span>
            </a>
          </li>
          <li>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition-colors">
              <FileText size={20} />
              <span>Rendiciones</span>
            </a>
          </li>
        </ul>
      </nav>

      {/* Usuario / Configuración al final */}
      <div className="p-4 border-t border-gray-800">
        <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-md transition-colors">
          <Users size={20} />
          <span>Usuarios</span>
        </a>
      </div>
    </aside>
  )
}