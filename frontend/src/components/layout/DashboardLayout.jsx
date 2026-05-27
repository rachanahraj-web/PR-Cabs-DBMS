import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Car, LayoutDashboard, PieChart, LogOut, Users, Settings } from 'lucide-react'

const NAV = [
  { to: '/dashboard',            label: 'Dashboard',  icon: LayoutDashboard },
  { to: '/dashboard/analytics',  label: 'Analytics',  icon: PieChart },
]

export default function DashboardLayout({ children }) {
  const loc      = useLocation()
  const navigate = useNavigate()
  const logout   = () => { localStorage.removeItem('pr_cabs_token'); navigate('/login') }

  return (
    <div className="min-h-screen flex bg-[#0d0020]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/[0.07] bg-black/30 hidden md:flex flex-col sticky top-0 h-screen flex-shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-white/[0.07]">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="bg-yellow-400 p-1.5 rounded-lg"><Car className="h-4 w-4 text-black" /></div>
            <span className="font-bold">PR Cabs Admin</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
          <p className="text-xs text-gray-600 uppercase tracking-widest font-semibold px-3 py-2">Menu</p>
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${loc.pathname === to ? 'bg-yellow-400/10 text-yellow-400' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
              <Icon className="h-4 w-4 flex-shrink-0" />{label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/[0.07] space-y-1">
          <Link to="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            <Car className="h-4 w-4" />View Live Site
          </Link>
          <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all">
            <LogOut className="h-4 w-4" />Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="md:hidden h-14 flex items-center justify-between px-4 border-b border-white/[0.07] bg-black/40 sticky top-0 z-30">
          <Link to="/" className="flex items-center gap-2"><div className="bg-yellow-400 p-1 rounded-lg"><Car className="h-4 w-4 text-black" /></div><span className="font-bold text-sm">PR Cabs Admin</span></Link>
          <button onClick={logout} className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition"><LogOut className="h-4 w-4" /></button>
        </header>
        {/* Mobile nav tabs */}
        <div className="md:hidden flex border-b border-white/[0.07] bg-black/20 overflow-x-auto">
          {NAV.map(({ to, label }) => (
            <Link key={to} to={to}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition whitespace-nowrap ${loc.pathname === to ? 'border-yellow-400 text-yellow-400' : 'border-transparent text-gray-400 hover:text-white'}`}>
              {label}
            </Link>
          ))}
        </div>

        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto w-full">{children}</div>
        </div>
      </main>
    </div>
  )
}
