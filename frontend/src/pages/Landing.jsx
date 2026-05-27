import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Car, MapPin, Navigation, Star, ShieldCheck, Zap, ArrowRight, Clock, Users } from 'lucide-react'

const fadeUp = (delay = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6, delay } })

const VEHICLES = [
  { type: 'Scooter', fare: 80,  icon: '🛵', desc: 'Solo city zips',       color: 'from-blue-600/20 to-blue-500/10 border-blue-500/30' },
  { type: 'Mini',    fare: 150, icon: '🚗', desc: 'Everyday rides',       color: 'from-purple-600/20 to-purple-500/10 border-purple-500/30' },
  { type: 'Sedan',   fare: 250, icon: '🚙', desc: 'Comfortable for 4',    color: 'from-yellow-600/20 to-yellow-500/10 border-yellow-500/30' },
  { type: 'SUV',     fare: 400, icon: '🚐', desc: 'Premium group rides',  color: 'from-emerald-600/20 to-emerald-500/10 border-emerald-500/30' },
]

const STATS = [
  ['5M+', 'Rides Completed', 'text-yellow-400'],
  ['50+', 'Cities Served',   'text-purple-400'],
  ['12k+','Driver Partners', 'text-blue-400'],
  ['4.8★','Average Rating',  'text-emerald-400'],
]

const FEATURES = [
  { icon: <Zap className="h-8 w-8 text-yellow-400" />, title: 'Lightning Fast', desc: 'Cab reaches you in under 5 minutes in major service areas with our smart routing.' },
  { icon: <ShieldCheck className="h-8 w-8 text-purple-400" />, title: 'Verified Drivers', desc: 'Every driver undergoes a strict 15-point background verification before joining.' },
  { icon: <Star className="h-8 w-8 text-blue-400" />, title: 'Premium Experience', desc: 'Clean, air-conditioned vehicles with professional, courteous drivers guaranteed.' },
]

export default function Landing() {
  return (
    <div className="flex flex-col">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden animated-gradient-bg">
        <svg className="absolute inset-0 w-full h-full opacity-[0.15] pointer-events-none" viewBox="0 0 1200 700" preserveAspectRatio="none">
          <path d="M0 350 Q300 180 600 350 T1200 350" fill="none" stroke="white" strokeWidth="1.5" className="path-animation" />
          <path d="M0 250 Q300 420 600 250 T1200 250" fill="none" stroke="white" strokeWidth="1" className="path-animation" style={{ animationDuration: '7s', animationDirection: 'reverse' }} />
        </svg>
        <div className="absolute top-[18%] left-[7%] opacity-20 float-animation"><Car size={80} className="text-white" /></div>
        <div className="absolute top-[60%] right-[8%] opacity-20 float-animation-delayed"><Navigation size={64} className="text-white" /></div>
        <div className="absolute bottom-[18%] left-[22%] opacity-20 float-animation-fast"><MapPin size={56} className="text-white" /></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-white/90 text-sm font-medium mb-8">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              India's #1 Premium Cab Network
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              Move Through India<br />With{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500">
                Confidence
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
              Fast, premium, and professional cab booking. Transparent pricing, verified drivers, and guaranteed comfort — every ride.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a0845] font-extrabold text-lg rounded-2xl hover:bg-yellow-50 transition-all hover:scale-105 shadow-[0_0_60px_-10px_rgba(255,255,255,0.4)]">
                Book a Ride Now <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/login"
                className="inline-flex items-center justify-center px-8 py-4 glass text-white font-bold text-lg rounded-2xl hover:bg-white/10 transition-all border border-white/20">
                Owner Dashboard
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────── */}
      <section className="py-12 border-y border-white/[0.07] bg-black/40">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map(([val, label, color], i) => (
            <motion.div key={label} {...fadeUp(i * 0.1)}>
              <div className={`text-4xl md:text-5xl font-black mb-1 ${color}`}>{val}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Vehicle Pricing ──────────────────────────────── */}
      <section className="py-24 bg-[#0a0018]">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div className="text-center mb-14" {...fadeUp()}>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Clear, Transparent <span className="text-yellow-400">Pricing</span></h2>
            <p className="text-gray-400 text-lg">No surge fees. No hidden charges. What you see is what you pay.</p>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {VEHICLES.map((v, i) => (
              <motion.div key={v.type} {...fadeUp(i * 0.1)}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`bg-gradient-to-br ${v.color} border rounded-2xl p-6 text-center cursor-pointer`}>
                <div className="text-5xl mb-4">{v.icon}</div>
                <div className="font-bold text-lg mb-1">{v.type}</div>
                <div className="text-3xl font-black text-yellow-400 mb-1">₹{v.fare}</div>
                <div className="text-xs text-gray-400">{v.desc}</div>
                <Link to="/book" className="mt-4 block w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium transition">
                  Book {v.type}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────── */}
      <section className="py-24 bg-black/30">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div className="text-center mb-14" {...fadeUp()}>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Why <span className="text-yellow-400">PR Cabs?</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">We combine cutting-edge technology with rigorous quality standards.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} {...fadeUp(i * 0.15)} whileHover={{ y: -8 }}
                className="p-8 rounded-2xl bg-white/[0.04] border border-white/[0.07] hover:border-yellow-400/20 hover:bg-white/[0.07] transition-all">
                <div className="mb-5 p-3 rounded-xl bg-white/5 w-fit">{f.icon}</div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────── */}
      <section className="py-24 bg-[#0a0018]">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp()}>
            <h2 className="text-4xl md:text-5xl font-black mb-6">Book in <span className="text-yellow-400">3 Steps</span></h2>
            <p className="text-gray-400 mb-10 leading-relaxed">Our streamlined process gets you on the road in seconds — no unnecessary steps, pure efficiency.</p>
            <div className="space-y-6">
              {[
                { n:'1', t:'Enter Your Route', d:'Enter pickup and destination — autocomplete suggests popular locations.' },
                { n:'2', t:'Choose Vehicle',   d:'Pick Scooter, Mini, Sedan, or SUV with instant, clear fare display.' },
                { n:'3', t:'Confirm & Ride',   d:'Review your booking, confirm, and your driver heads your way.' },
              ].map(({ n, t, d }) => (
                <div key={n} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center font-black text-yellow-400 text-xl flex-shrink-0">{n}</div>
                  <div><h4 className="font-bold text-lg mb-1">{t}</h4><p className="text-gray-400 text-sm leading-relaxed">{d}</p></div>
                </div>
              ))}
            </div>
            <Link to="/book" className="inline-flex items-center gap-2 mt-10 px-6 py-3.5 bg-yellow-400 text-black font-bold rounded-xl hover:bg-yellow-300 transition-all hover:scale-105">
              Book Your Ride <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Mockup card */}
          <motion.div {...fadeUp(0.2)} className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-purple-900/30 to-blue-900/20 border border-white/10 overflow-hidden flex items-center justify-center p-8">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
              <div className="w-full max-w-xs glass rounded-2xl p-6 z-10 shadow-2xl">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center"><div className="w-3 h-3 bg-green-500 rounded-full" /></div>
                    <div className="flex-1 space-y-1.5"><div className="h-3 bg-white/20 rounded w-full" /><div className="h-2 bg-white/10 rounded w-2/3" /></div>
                  </div>
                  <div className="pl-4 py-1"><div className="border-l-2 border-dashed border-white/20 h-6" /></div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center"><div className="w-3 h-3 bg-red-500 rounded-full" /></div>
                    <div className="flex-1 space-y-1.5"><div className="h-3 bg-white/20 rounded w-5/6" /><div className="h-2 bg-white/10 rounded w-1/2" /></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    {['Scooter ₹80','Mini ₹150','Sedan ₹250','SUV ₹400'].map(v => (
                      <div key={v} className="text-xs bg-white/10 rounded-lg px-2 py-1.5 text-center text-gray-300">{v}</div>
                    ))}
                  </div>
                  <div className="h-10 bg-yellow-400 rounded-xl flex items-center justify-center"><span className="text-black font-bold text-sm">Confirm Booking</span></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-24 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #5b21b6, #4338ca, #7c3aed)' }}>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <motion.div {...fadeUp()}>
            <h2 className="text-4xl md:text-5xl font-black mb-6">Ready to ride with us?</h2>
            <p className="text-white/80 text-xl mb-10">Join over 5 million satisfied riders across India.</p>
            <Link to="/book" className="inline-flex items-center gap-2 px-10 py-4 bg-yellow-400 text-black font-extrabold text-lg rounded-2xl hover:bg-yellow-300 transition-all hover:scale-105 shadow-2xl shadow-yellow-400/30">
              Book Your Ride Now <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
