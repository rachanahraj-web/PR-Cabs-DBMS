import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Car, Menu, X, Phone } from 'lucide-react'

export default function MainLayout({ children }) {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  const active = (p) => loc.pathname === p

  return (
    <div className="min-h-screen flex flex-col bg-[#0d0020]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-black/50 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="bg-yellow-400 p-1.5 rounded-xl group-hover:bg-yellow-300 transition">
              <Car className="h-5 w-5 text-black" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">PR Cabs</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {[['/', 'Home'], ['/book', 'Book a Ride']].map(([path, label]) => (
              <Link key={path} to={path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${active(path) ? 'text-yellow-400 bg-yellow-400/10' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}>
                {label}
              </Link>
            ))}
            <div className="h-5 w-px bg-white/10 mx-2" />
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition">
              Owner Login
            </Link>
            <Link to="/book" className="ml-1 px-5 py-2 bg-yellow-400 text-black text-sm font-bold rounded-xl hover:bg-yellow-300 transition-all hover:scale-105 shadow-lg shadow-yellow-400/20">
              Book Now
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button className="md:hidden p-2 text-white" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-white/[0.07] bg-black/80 backdrop-blur-2xl p-4 flex flex-col gap-2">
            {[['/', 'Home'], ['/book', 'Book a Ride'], ['/login', 'Owner Login']].map(([path, label]) => (
              <Link key={path} to={path} onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition ${active(path) ? 'bg-yellow-400/10 text-yellow-400' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`}>
                {label}
              </Link>
            ))}
            <Link to="/book" onClick={() => setOpen(false)} className="mt-2 px-4 py-3 bg-yellow-400 text-black font-bold rounded-xl text-center text-sm">
              Book a Ride Now
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] bg-black/30 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div className="md:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="bg-yellow-400 p-1.5 rounded-lg"><Car className="h-4 w-4 text-black" /></div>
                <span className="font-bold text-lg">PR Cabs</span>
              </Link>
              <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
                India's most reliable premium cab booking platform. Professional drivers, transparent pricing, and guaranteed safety.
              </p>
              <div className="flex items-center gap-2 mt-4 text-sm text-yellow-400">
                <Phone className="h-4 w-4" /><span>1800-PR-CABS (Toll Free)</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Services</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                {['City Rides', 'Airport Transfers', 'Outstation', 'Corporate Rentals', 'Tours'].map(s => (
                  <li key={s} className="hover:text-gray-300 cursor-pointer transition">{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-300">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                {['About Us', 'Careers', 'Partner With Us', 'Safety', 'Contact'].map(s => (
                  <li key={s} className="hover:text-gray-300 cursor-pointer transition">{s}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-white/[0.07] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} PR Cabs Pvt. Ltd. All rights reserved.</p>
            <div className="flex gap-5 text-xs text-gray-600">
              {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(l => (
                <span key={l} className="hover:text-gray-400 cursor-pointer transition">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
