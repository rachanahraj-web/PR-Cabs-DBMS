import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { MapPin, Navigation, Clock, CheckCircle2, ArrowRight, X, Car } from 'lucide-react'
import { createBooking } from '../api'
import MapView from '../components/MapView'

const VEHICLES = [
  { type:'scooter', label:'Scooter', fare:80,  icon:'🛵', desc:'Solo city zips',      color:'border-blue-500/40' },
  { type:'mini',    label:'Mini',    fare:150, icon:'🚗', desc:'Affordable rides',    color:'border-purple-500/40' },
  { type:'sedan',   label:'Sedan',   fare:250, icon:'🚙', desc:'Comfortable for 4',  color:'border-yellow-500/40' },
  { type:'suv',     label:'SUV',     fare:400, icon:'🚐', desc:'Premium & spacious',  color:'border-emerald-500/40' },
]
const TIMES = ['05:00','05:30','06:00','06:30','07:00','07:30','08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30','22:00']
const PLACES = ['Connaught Place, New Delhi','Indira Gandhi Airport, Delhi','Cyber City, Gurugram','Noida Sector 18','Hauz Khas Village, Delhi','South Extension, New Delhi','Saket, New Delhi','Dwarka, New Delhi','Lajpat Nagar, New Delhi','Karol Bagh, New Delhi','Rohini, New Delhi','Vasant Kunj, New Delhi','Greater Kailash, New Delhi','Nehru Place, New Delhi','Khan Market, New Delhi','Rajiv Chowk, New Delhi','Pitampura, New Delhi','Janakpuri, New Delhi','Vasant Vihar, New Delhi','Patel Nagar, New Delhi','Sarojini Nagar, New Delhi','Laxmi Nagar, New Delhi']

function AutoInput({ label, value, onChange, placeholder, icon }) {
  const [filtered, setFiltered] = useState([])
  const [open, setOpen]         = useState(false)
  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-gray-300 mb-2">{label}</label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2">{icon}</span>
        <input value={value}
          onChange={e => { onChange(e.target.value); setFiltered(PLACES.filter(p => p.toLowerCase().includes(e.target.value.toLowerCase())).slice(0,6)) }}
          onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 180)}
          placeholder={placeholder}
          className="w-full bg-black/30 border border-white/10 rounded-xl pl-10 pr-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/20 transition text-sm" />
      </div>
      {open && filtered.length > 0 && (
        <div className="absolute z-50 w-full mt-1 glass rounded-xl overflow-hidden shadow-2xl border border-white/10">
          {filtered.map(p => (
            <button key={p} type="button" onMouseDown={() => { onChange(p); setFiltered([]) }}
              className="w-full text-left px-4 py-2.5 text-sm text-gray-200 hover:bg-white/10 transition flex items-center gap-2">
              <MapPin className="h-3 w-3 text-gray-500 flex-shrink-0" />{p}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Book() {
  const [form, setForm]       = useState({ userName:'', phone:'', email:'', pickupLocation:'', destination:'', rideDate:'today', rideTime:'09:00', vehicleType:'sedan', notes:'' })
  const [showMap, setShowMap] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [done, setDone]       = useState(false)
  const [created, setCreated] = useState(null)

  const fare = VEHICLES.find(v => v.type === form.vehicleType)?.fare ?? 250
  const set  = (k) => (v) => setForm(p => ({ ...p, [k]: typeof v === 'string' ? v : v.target.value }))

  const mutation = useMutation({
    mutationFn: () => createBooking({ ...form, fare }),
    onSuccess: (data) => { setCreated(data); setConfirm(false); setDone(true); toast.success('Booking confirmed! 🎉') },
    onError:   ()    => toast.error('Booking failed. Please try again.'),
  })

  const submit = (e) => {
    e.preventDefault()
    if (!form.userName.trim()) return toast.error('Full name is required')
    if (!form.phone.trim() || form.phone.length < 10) return toast.error('Enter a valid 10-digit phone number')
    if (!form.pickupLocation.trim()) return toast.error('Pickup location is required')
    if (!form.destination.trim())    return toast.error('Destination is required')
    setConfirm(true)
  }

  if (done && created) return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <motion.div initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ type:'spring', stiffness:200 }}
        className="text-center max-w-sm glass rounded-3xl p-10 border border-yellow-400/20 shadow-2xl">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-10 w-10 text-emerald-400" />
        </div>
        <h2 className="text-3xl font-black mb-3">Booking Confirmed!</h2>
        <p className="text-gray-400 mb-2 text-sm">Booking ID: <span className="text-yellow-400 font-mono font-bold">#{created.id}</span></p>
        <p className="text-gray-400 mb-6 text-sm leading-relaxed">
          Your <span className="text-yellow-400 font-bold capitalize">{created.vehicleType}</span> is booked for{' '}
          <span className="text-yellow-400 font-bold">{created.rideDate}</span> at{' '}
          <span className="text-yellow-400 font-bold">{created.rideTime}</span>
        </p>
        <p className="text-4xl font-black text-yellow-400 mb-8">₹{created.fare}</p>
        <button onClick={() => { setDone(false); setCreated(null); setForm({ userName:'', phone:'', email:'', pickupLocation:'', destination:'', rideDate:'today', rideTime:'09:00', vehicleType:'sedan', notes:'' }) }}
          className="w-full py-3.5 bg-yellow-400 text-black font-extrabold rounded-xl hover:bg-yellow-300 transition">
          Book Another Ride
        </button>
      </motion.div>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black mb-3">Book Your <span className="text-yellow-400">Ride</span></h1>
          <p className="text-gray-400 text-lg">Fill in the details below — your cab arrives in minutes.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* ── Form ─────────────────────────────────────── */}
          <form onSubmit={submit} className="lg:col-span-2 space-y-8 glass rounded-2xl p-7 border border-white/[0.07]">

            {/* Personal */}
            <div>
              <p className="text-xs font-bold text-yellow-400 uppercase tracking-widest mb-4">Your Details</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[['Full Name *','text','userName','Ravi Kumar'],['Phone *','tel','phone','9876543210']].map(([label,type,key,ph]) => (
                  <div key={key}>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">{label}</label>
                    <input type={type} value={form[key]} onChange={set(key)} placeholder={ph} maxLength={key==='phone'?10:undefined} required={key!=='email'}
                      className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400/50 transition text-sm" />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Email <span className="text-gray-600">(optional)</span></label>
                  <input type="email" value={form.email} onChange={set('email')} placeholder="ravi@example.com"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400/50 transition text-sm" />
                </div>
              </div>
            </div>

            {/* Route */}
            <div>
              <p className="text-xs font-bold text-yellow-400 uppercase tracking-widest mb-4">Your Route</p>
              <div className="space-y-4">
                <AutoInput label="Pickup Location *" value={form.pickupLocation} onChange={set('pickupLocation')} placeholder="Where should we pick you up?" icon={<MapPin className="h-4 w-4 text-emerald-400" />} />
                <AutoInput label="Destination *" value={form.destination} onChange={set('destination')} placeholder="Where are you going?" icon={<Navigation className="h-4 w-4 text-red-400" />} />
              </div>
              {(form.pickupLocation || form.destination) && (
                <button type="button" onClick={() => setShowMap(!showMap)} className="mt-3 text-xs text-yellow-400 hover:text-yellow-300 underline underline-offset-2 transition font-medium">
                  {showMap ? '▲ Hide map' : '🗺️ Preview route on map'}
                </button>
              )}
              <AnimatePresence>
                {showMap && (
                  <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }} exit={{ opacity:0, height:0 }} className="overflow-hidden mt-3">
                    <MapView pickup={form.pickupLocation} destination={form.destination} height="260px" />
                    <p className="text-xs text-gray-600 mt-1.5 text-center">🟢 Green = Pickup &nbsp;·&nbsp; 🔴 Red = Destination</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Schedule */}
            <div>
              <p className="text-xs font-bold text-yellow-400 uppercase tracking-widest mb-4">Schedule</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Ride Date</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['today','tomorrow'].map(d => (
                      <button key={d} type="button" onClick={() => set('rideDate')(d)}
                        className={`py-3.5 rounded-xl text-sm font-bold capitalize border transition-all ${form.rideDate===d ? 'bg-yellow-400 text-black border-yellow-400 shadow-lg shadow-yellow-400/20' : 'bg-black/30 text-gray-300 border-white/10 hover:border-yellow-400/30'}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2"><Clock className="h-3.5 w-3.5 inline mr-1 mb-0.5" />Pickup Time</label>
                  <select value={form.rideTime} onChange={set('rideTime')}
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-yellow-400/50 transition text-sm appearance-none cursor-pointer">
                    {TIMES.map(t => <option key={t} value={t} className="bg-[#0d0020]">{t}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Vehicle */}
            <div>
              <p className="text-xs font-bold text-yellow-400 uppercase tracking-widest mb-4">Choose Vehicle</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {VEHICLES.map(v => (
                  <button key={v.type} type="button" onClick={() => set('vehicleType')(v.type)}
                    className={`p-4 rounded-xl border-2 text-center transition-all hover:scale-[1.02] ${form.vehicleType===v.type ? 'border-yellow-400 bg-yellow-400/10 shadow-lg shadow-yellow-400/10' : `bg-black/20 ${v.color} hover:bg-white/5`}`}>
                    <div className="text-3xl mb-2">{v.icon}</div>
                    <div className="font-bold text-sm mb-0.5">{v.label}</div>
                    <div className={`text-lg font-black ${form.vehicleType===v.type ? 'text-yellow-400' : 'text-gray-300'}`}>₹{v.fare}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{v.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Special Instructions <span className="text-gray-600">(optional)</span></label>
              <textarea value={form.notes} onChange={set('notes')} placeholder="e.g. Call on arrival, need luggage help..."
                className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400/50 transition text-sm resize-none" rows={2} />
            </div>

            <button type="submit" className="w-full py-4 bg-yellow-400 text-black font-extrabold text-lg rounded-xl hover:bg-yellow-300 transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg shadow-yellow-400/20 flex items-center justify-center gap-2">
              Review & Confirm Booking <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          {/* ── Sidebar ──────────────────────────────────── */}
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6 border border-white/[0.07] sticky top-20">
              <p className="text-xs font-bold text-yellow-400 uppercase tracking-widest mb-5">Fare Summary</p>
              <div className="space-y-3 text-sm">
                {[
                  ['Vehicle',   VEHICLES.find(v=>v.type===form.vehicleType)?.label ?? '—'],
                  ['Date',      form.rideDate],
                  ['Time',      form.rideTime],
                  ...(form.pickupLocation ? [['Pickup', form.pickupLocation]] : []),
                  ...(form.destination   ? [['Drop',   form.destination]]    : []),
                ].map(([l,v]) => (
                  <div key={l} className="flex justify-between gap-4">
                    <span className="text-gray-500">{l}</span>
                    <span className="text-right text-white font-medium capitalize truncate max-w-[160px]" title={v}>{v}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 mt-5 pt-5 flex justify-between items-center">
                <span className="text-gray-300 font-semibold">Total Fare</span>
                <span className="text-3xl font-black text-yellow-400">₹{fare}</span>
              </div>
            </div>

            <div className="glass rounded-2xl p-5 border border-emerald-500/20 bg-emerald-500/[0.04]">
              <div className="flex gap-3 text-sm text-emerald-300">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <div><strong>Price-Lock Guarantee</strong><p className="text-emerald-400/70 text-xs mt-1">Fare shown is final. No hidden fees, surge charges, or surprises at pickup.</p></div>
              </div>
            </div>

            <div className="glass rounded-2xl p-5 border border-white/[0.07]">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Support</p>
              <p className="text-xs text-gray-500">Need help booking? Call us at<br /><span className="text-yellow-400 font-mono font-semibold">1800-PR-CABS</span> (Toll Free)</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Confirm Modal ─────────────────────────────── */}
      <AnimatePresence>
        {confirm && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
            onClick={e => { if (e.target === e.currentTarget) setConfirm(false) }}>
            <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} exit={{ scale:0.9, opacity:0 }}
              className="glass rounded-2xl p-8 max-w-sm w-full border border-white/10 shadow-2xl">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-black">Confirm Booking</h3>
                <button onClick={() => setConfirm(false)} className="p-1.5 hover:bg-white/10 rounded-lg transition"><X className="h-4 w-4 text-gray-400" /></button>
              </div>
              <div className="space-y-3 text-sm mb-6 bg-black/20 rounded-xl p-4">
                {[['Rider',form.userName],['Phone',form.phone],['Pickup',form.pickupLocation],['Drop',form.destination],['Date & Time',`${form.rideDate} at ${form.rideTime}`],['Vehicle',form.vehicleType],['Fare',`₹${fare}`]].map(([l,v]) => (
                  <div key={l} className="flex justify-between gap-3">
                    <span className="text-gray-500 flex-shrink-0">{l}</span>
                    <span className="text-white font-medium capitalize text-right truncate">{v}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => mutation.mutate()} disabled={mutation.isPending}
                className="w-full py-3.5 bg-yellow-400 text-black font-extrabold rounded-xl hover:bg-yellow-300 transition disabled:opacity-50 flex items-center justify-center gap-2">
                {mutation.isPending ? 'Creating Booking...' : <><CheckCircle2 className="h-4 w-4" /> Confirm Booking</>}
              </button>
              <button onClick={() => setConfirm(false)} className="w-full mt-2 py-2.5 text-sm text-gray-400 hover:text-white transition">
                Back to Edit
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
