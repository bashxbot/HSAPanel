import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

interface LayoutProps {
  children: ReactNode
}

const menuItems = [
  { path: '/', label: 'Overview', icon: '📊' },
  { path: '/keys', label: 'Inventory (Keys)', icon: '🔑' },
  { path: '/products', label: 'Catalog', icon: '📦' },
  { path: '/admins', label: 'Staff Management', icon: '👑' },
  { path: '/premium-users', label: 'VIP Clients', icon: '💎' },
  { path: '/sellers', label: 'Partners', icon: '🤝' },
  { path: '/web-users', label: 'Access Control', icon: '🔐' },
]

export default function Layout({ children }: LayoutProps) {
  const { user, logout } = useAuth()
  const location = useLocation()

  return (
    <div className="min-h-screen flex bg-[#050508]">
      <aside className="w-72 glass-sidebar fixed h-full z-20 flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl shadow-lg shadow-indigo-500/20">
              H
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">HSA Panel</h1>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">System Online</p>
              </div>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link rounded-xl ${
                location.pathname === item.path
                  ? 'nav-link-active'
                  : 'nav-link-inactive'
              }`}
            >
              <span className="mr-3 text-xl opacity-80">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
        
        <div className="p-6 m-4 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/30">
              {user?.username[0].toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.username}</p>
              <p className="text-[10px] text-indigo-400 uppercase font-bold tracking-tighter">Root Admin</p>
            </div>
            <button
              onClick={logout}
              className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
              title="Logout"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </aside>
      
      <main className="flex-1 ml-72 p-10 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.05),transparent_40%)]">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
