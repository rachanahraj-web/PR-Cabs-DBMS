import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { getAnalytics, getStats } from '../api'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, BarChart, Bar,
} from 'recharts'
import { TrendingUp, PieChart as PieIcon, BarChart2 } from 'lucide-react'

const VEHICLE_COLORS  = ['#f59e0b','#7c3aed','#6366f1','#ec4899','#10b981']
const STATUS_COLORS   = { completed:'#10b981', pending:'#f59e0b', cancelled:'#ef4444', confirmed:'#6366f1', in_progress:'#3b82f6' }
const TT = { backgroundColor:'rgba(8,4,25,0.97)', borderColor:'rgba(255,255,255,0.1)', borderRadius:'10px', color:'#fff' }

const Card = ({ title, desc, icon, children, full }) => (
  <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
    className={`bg-white/[0.04] border border-white/[0.07] rounded-2xl p-6 ${full ? 'col-span-full' : ''}`}>
    <div className="flex items-center gap-2 mb-1">
      {icon && <div className="text-yellow-400">{icon}</div>}
      <h3 className="font-bold text-lg">{title}</h3>
    </div>
    {desc && <p className="text-gray-400 text-sm mb-5">{desc}</p>}
    {children}
  </motion.div>
)

export default function Analytics() {
  const { data: analytics, isLoading: aLoad } = useQuery({ queryKey: ['analytics'], queryFn: getAnalytics })
  const { data: stats,    isLoading: sLoad }  = useQuery({ queryKey: ['stats'],     queryFn: getStats })

  if (aLoad || sLoad) return (
    <div className="space-y-6">
      <div className="h-8 bg-white/10 rounded-lg w-56 animate-pulse" />
      <div className="grid grid-cols-3 gap-4">{[1,2,3].map(i=><div key={i} className="h-24 bg-white/5 rounded-2xl animate-pulse border border-white/[0.07]" />)}</div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">{[1,2,3].map(i=><div key={i} className="h-72 bg-white/5 rounded-2xl animate-pulse border border-white/[0.07]" />)}</div>
    </div>
  )

  const completionRate = stats?.totalRides ? Math.round((stats.completedRides/stats.totalRides)*100) : 0

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black">Analytics Dashboard</h1>
        <p className="text-gray-400 mt-1">Deep insights into fleet performance, earnings, and trends.</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label:'Total All-Time Rides',   value: stats?.totalRides ?? 0,                           color:'text-blue-400',   bg:'bg-blue-400/10' },
          { label:'Total All-Time Earnings', value:`₹${(stats?.totalEarnings ?? 0).toLocaleString()}`, color:'text-yellow-400', bg:'bg-yellow-400/10' },
          { label:'Completion Rate',         value:`${completionRate}%`,                               color:'text-emerald-400',bg:'bg-emerald-400/10' },
        ].map(({ label, value, color, bg }) => (
          <motion.div key={label} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
            className={`${bg} border border-white/[0.07] rounded-2xl p-5`}>
            <p className="text-gray-400 text-sm mb-1">{label}</p>
            <p className={`text-3xl font-black ${color}`}>{value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Earnings Trend */}
        <Card title="Daily Earnings Trend" desc="Revenue generated per day" icon={<TrendingUp className="h-5 w-5" />} full>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={analytics?.dailyBookings || []} margin={{ top:5, right:20, left:0, bottom:0 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#f59e0b" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" stroke="#4b5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4b5563" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `₹${v}`} />
              <Tooltip contentStyle={TT} formatter={v => [`₹${v}`, 'Earnings']} />
              <Area type="monotone" dataKey="earnings" stroke="#f59e0b" strokeWidth={2.5} fillOpacity={1} fill="url(#g1)" dot={{ fill:'#f59e0b', r:3, strokeWidth:0 }} activeDot={{ r:5 }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Vehicle popularity */}
        <Card title="Vehicle Popularity" desc="Booking share by vehicle type" icon={<PieIcon className="h-5 w-5" />}>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={analytics?.vehicleDistribution || []} cx="50%" cy="48%" innerRadius={72} outerRadius={108} paddingAngle={4} dataKey="count" nameKey="vehicleType">
                {(analytics?.vehicleDistribution || []).map((_, i) => <Cell key={i} fill={VEHICLE_COLORS[i % VEHICLE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={TT} />
              <Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ color:'#9ca3af', fontSize:12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Status breakdown */}
        <Card title="Booking Status Breakdown" desc="Distribution across all booking statuses" icon={<BarChart2 className="h-5 w-5" />}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={analytics?.statusBreakdown || []} layout="vertical" margin={{ top:5, right:20, left:20, bottom:5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" stroke="#4b5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis dataKey="status" type="category" stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} width={90} />
              <Tooltip contentStyle={TT} />
              <Bar dataKey="count" radius={[0,6,6,0]}>
                {(analytics?.statusBreakdown || []).map((e, i) => <Cell key={i} fill={STATUS_COLORS[e.status] || VEHICLE_COLORS[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Daily booking count */}
        <Card title="Daily Booking Volume" desc="Number of bookings per day" icon={<BarChart2 className="h-5 w-5" />}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={analytics?.dailyBookings || []} margin={{ top:5, right:20, left:0, bottom:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" stroke="#4b5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4b5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={TT} />
              <Bar dataKey="count" fill="#7c3aed" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
