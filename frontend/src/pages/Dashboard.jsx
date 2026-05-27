import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Car, Clock, CheckCircle2, XCircle, TrendingUp, CalendarDays, Search, MoreVertical, Trash2, RefreshCw } from 'lucide-react'
import { getStats, getBookings, updateBooking, deleteBooking } from '../api'

const STATUS_STYLE = {
  completed:   'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25',
  cancelled:   'bg-red-500/15 text-red-400 border border-red-500/25',
  pending:     'bg-yellow-500/15 text-yellow-400 border border-yellow-500/25',
  confirmed:   'bg-blue-500/15 text-blue-400 border border-blue-500/25',
  in_progress: 'bg-purple-500/15 text-purple-400 border border-purple-500/25',
}

function StatCard({ label, value, icon, color, bg, delay=0 }) {
  return (
    <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay }}
      className={`${bg} border border-white/[0.07] rounded-2xl p-5 flex items-center justify-between hover:scale-[1.02] transition-transform`}>
      <div>
        <p className="text-sm text-gray-400 mb-1.5">{label}</p>
        <p className={`text-3xl font-black ${color}`}>{value}</p>
      </div>
      <div className={`p-3.5 rounded-xl ${bg} border border-white/[0.07]`}>{icon}</div>
    </motion.div>
  )
}

export default function Dashboard() {
  const qc             = useQueryClient()
  const [date, setDate] = useState('all')
  const [search, setSearch] = useState('')
  const [menu, setMenu]     = useState(null)

  const { data: stats, isLoading: sLoad, refetch: refetchStats } = useQuery({ queryKey:['stats'],            queryFn: getStats })
  const { data: bookings=[], isLoading: bLoad, refetch: refetchB } = useQuery({
    queryKey: ['bookings', date, search],
    queryFn:  () => getBookings({ date, search }),
    keepPreviousData: true,
  })

  const invalidate = () => { qc.invalidateQueries({queryKey:['bookings']}); qc.invalidateQueries({queryKey:['stats']}) }

  const updMut = useMutation({
    mutationFn: ({ id, status }) => updateBooking(id, { status }),
    onSuccess:  (_, { status }) => { toast.success(`Marked as ${status}`); invalidate(); setMenu(null) },
    onError:    () => toast.error('Update failed. Please try again.'),
  })
  const delMut = useMutation({
    mutationFn: (id) => deleteBooking(id),
    onSuccess:  () => { toast.success('Booking deleted'); invalidate(); setMenu(null) },
    onError:    () => toast.error('Delete failed. Please try again.'),
  })

  return (
    <div className="space-y-8" onClick={() => setMenu(null)}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black">Fleet Overview</h1>
          <p className="text-gray-400 mt-1">Monitor bookings, manage rides, and track earnings.</p>
        </div>
        <button onClick={() => { refetchStats(); refetchB() }}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm text-gray-300 hover:text-white hover:bg-white/10 transition">
          <RefreshCw className="h-4 w-4" />Refresh
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard delay={0}   label="Today's Rides"    value={sLoad?'…':stats?.totalToday??0}            color="text-blue-400"    bg="bg-blue-500/[0.06]"    icon={<Car className="h-5 w-5 text-blue-400" />} />
        <StatCard delay={0.05} label="Tomorrow's Rides" value={sLoad?'…':stats?.totalTomorrow??0}         color="text-purple-400"  bg="bg-purple-500/[0.06]"  icon={<CalendarDays className="h-5 w-5 text-purple-400" />} />
        <StatCard delay={0.1}  label="Pending Rides"    value={sLoad?'…':stats?.pendingRides??0}           color="text-yellow-400"  bg="bg-yellow-500/[0.06]"  icon={<Clock className="h-5 w-5 text-yellow-400" />} />
        <StatCard delay={0.15} label="Today's Earnings" value={sLoad?'…':`₹${(stats?.earningsToday??0).toLocaleString()}`} color="text-emerald-400" bg="bg-emerald-500/[0.06]" icon={<TrendingUp className="h-5 w-5 text-emerald-400" />} />
      </div>

      {/* Bookings table */}
      <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden">
        {/* Table header toolbar */}
        <div className="p-5 border-b border-white/[0.07] flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div>
            <h2 className="font-bold text-lg">Bookings</h2>
            <p className="text-xs text-gray-500">{bLoad ? '…' : `${bookings.length} results`}</p>
          </div>
          <div className="flex gap-3 items-center flex-wrap">
            {/* Date filter */}
            <div className="flex bg-black/30 rounded-xl p-1 gap-0.5">
              {['all','today','tomorrow'].map(d => (
                <button key={d} onClick={() => setDate(d)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition ${date===d ? 'bg-yellow-400 text-black shadow-md' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                  {d==='all'?'All Rides':d}
                </button>
              ))}
            </div>
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, phone..."
                className="bg-black/30 border border-white/10 rounded-xl pl-8 pr-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400/40 w-44 transition" />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[750px]">
            <thead>
              <tr className="border-b border-white/[0.07] bg-black/20">
                {['Customer','Route','Schedule','Vehicle','Fare','Status','Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bLoad ? (
                Array(6).fill(0).map((_,i) => (
                  <tr key={i} className="border-b border-white/[0.04]">
                    {Array(7).fill(0).map((_,j) => <td key={j} className="px-4 py-4"><div className="h-4 bg-white/10 rounded animate-pulse" /></td>)}
                  </tr>
                ))
              ) : bookings.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-16 text-center text-gray-500">
                  <Car className="h-8 w-8 mx-auto mb-2 opacity-30" />
                  No bookings found for the selected filters.
                </td></tr>
              ) : bookings.map(b => (
                <tr key={b.id} className="border-b border-white/[0.04] hover:bg-white/[0.025] transition group">
                  <td className="px-4 py-3.5">
                    <div className="font-semibold">{b.userName}</div>
                    <div className="text-xs text-gray-500">{b.phone}</div>
                  </td>
                  <td className="px-4 py-3.5 max-w-[180px]">
                    <div className="truncate text-xs"><span className="text-emerald-400 font-bold mr-1">↑</span>{b.pickupLocation}</div>
                    <div className="truncate text-xs text-gray-400"><span className="text-red-400 font-bold mr-1">↓</span>{b.destination}</div>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <div className="capitalize font-medium text-xs">{b.rideDate}</div>
                    <div className="text-xs text-gray-500">{b.rideTime}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5 capitalize text-xs"><Car className="h-3.5 w-3.5 text-gray-500" />{b.vehicleType}</div>
                  </td>
                  <td className="px-4 py-3.5 font-black text-yellow-400">₹{b.fare}</td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize whitespace-nowrap ${STATUS_STYLE[b.status] || STATUS_STYLE.pending}`}>{b.status?.replace('_',' ')}</span>
                  </td>
                  <td className="px-4 py-3.5" onClick={e => e.stopPropagation()}>
                    <div className="relative">
                      <button onClick={() => setMenu(menu === b.id ? null : b.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition opacity-0 group-hover:opacity-100">
                        <MoreVertical className="h-4 w-4 text-gray-400" />
                      </button>
                      {menu === b.id && (
                        <div className="absolute right-0 top-full mt-1 z-50 w-52 glass rounded-xl border border-white/10 py-1.5 shadow-2xl">
                          <button onClick={() => updMut.mutate({id:b.id, status:'completed'})} disabled={b.status==='completed'}
                            className="w-full text-left px-4 py-2.5 text-sm text-emerald-400 hover:bg-white/5 disabled:opacity-40 flex items-center gap-2.5 transition">
                            <CheckCircle2 className="h-4 w-4" />Mark Completed
                          </button>
                          <button onClick={() => updMut.mutate({id:b.id, status:'confirmed'})} disabled={b.status==='confirmed'}
                            className="w-full text-left px-4 py-2.5 text-sm text-blue-400 hover:bg-white/5 disabled:opacity-40 flex items-center gap-2.5 transition">
                            <CheckCircle2 className="h-4 w-4" />Mark Confirmed
                          </button>
                          <button onClick={() => updMut.mutate({id:b.id, status:'cancelled'})} disabled={b.status==='cancelled'}
                            className="w-full text-left px-4 py-2.5 text-sm text-yellow-400 hover:bg-white/5 disabled:opacity-40 flex items-center gap-2.5 transition">
                            <XCircle className="h-4 w-4" />Mark Cancelled
                          </button>
                          <div className="border-t border-white/10 my-1.5" />
                          <button onClick={() => { if(confirm(`Delete booking #${b.id}?`)) delMut.mutate(b.id) }}
                            className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2.5 transition">
                            <Trash2 className="h-4 w-4" />Delete Booking
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table footer */}
        <div className="px-5 py-3 border-t border-white/[0.07] flex items-center justify-between">
          <p className="text-xs text-gray-600">{bookings.length} booking{bookings.length!==1?'s':''} shown</p>
          <p className="text-xs text-gray-600">Total fare: <span className="text-yellow-400 font-semibold">₹{bookings.reduce((s,b)=>s+b.fare,0).toLocaleString()}</span></p>
        </div>
      </div>
    </div>
  )
}
