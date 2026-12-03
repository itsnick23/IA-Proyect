import { Bell, UserCircle } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-gray-900 border-b border-gray-800 h-16 flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold text-white">Panel de Control</h2>
      
      <div className="flex items-center gap-4">
        <button className="text-gray-400 hover:text-white transition-colors">
          <Bell size={20} />
        </button>
        <div className="flex items-center gap-2 text-gray-300">
          <UserCircle size={24} />
          <span className="text-sm font-medium">Administrador</span>
        </div>
      </div>
    </header>
  )
}