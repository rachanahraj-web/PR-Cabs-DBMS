import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import { Car, LockKeyhole, Eye, EyeOff } from 'lucide-react'
import { login } from '../api'

export default function Login() {
  const [password, setPassword] = useState('')
  const [show, setShow]         = useState(false)
  const navigate                = useNavigate()

  const mutation = useMutation({
    mutationFn: (pw) => login(pw),
    onSuccess: (data) => {
      if (data.success && data.token) {
        localStorage.setItem('pr_cabs_token', data.token)
        toast.success('Welcome back! Redirecting to dashboard...')
        setTimeout(() => navigate('/dashboard'), 500)
      } else {
        toast.error('Invalid password. Please try again.')
      }
    },
    onError: () => toast.error('Login failed. Check your password and try again.'),
  })

  return (
    <div className="min-h-screen w-full flex items-center justify-center animated-gradient-bg p-4 relative overflow-hidden">
      <div className="absolute top-[15%] left-[8%] opacity-[0.15] float-animation"><Car size={140} className="text-white" /></div>
      <div className="absolute bottom-[15%] right-[8%] opacity-[0.15] float-animation-delayed"><Car size={100} className="text-white" /></div>

      <motion.div initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5 }} className="w-full max-w-sm z-10">
        <Link to="/" className="flex items-center justify-center gap-2.5 mb-8 text-white hover:opacity-80 transition-opacity">
          <div className="bg-yellow-400 p-2 rounded-xl"><Car className="h-6 w-6 text-black" /></div>
          <span className="text-3xl font-black tracking-tight">PR Cabs</span>
        </Link>

        <div className="glass rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-yellow-400/15 border border-yellow-400/30 flex items-center justify-center mx-auto mb-5">
              <LockKeyhole className="h-7 w-7 text-yellow-400" />
            </div>
            <h1 className="text-2xl font-black">Owner Portal</h1>
            <p className="text-gray-400 text-sm mt-2">Sign in to manage your fleet dashboard</p>
          </div>

          <form onSubmit={e => { e.preventDefault(); if (password) mutation.mutate(password) }} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Admin Password</label>
              <div className="relative">
                <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your admin password" required
                  className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/20 transition pr-11 h-12" />
                <button type="button" onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition p-1">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={mutation.isPending || !password}
              className="w-full py-3.5 bg-yellow-400 text-black font-extrabold rounded-xl hover:bg-yellow-300 transition-all disabled:opacity-50 h-12 text-base hover:scale-[1.01] active:scale-[0.99]">
              {mutation.isPending ? 'Signing in...' : 'Sign in to Dashboard'}
            </button>
          </form>

          
      
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          <Link to="/" className="text-gray-400 hover:text-white transition">← Back to Home</Link>
        </p>
      </motion.div>
    </div>
  )
}
