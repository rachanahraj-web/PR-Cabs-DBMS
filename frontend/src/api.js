import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

// ─── Auth ────────────────────────────────────────────────────
export const login    = (password) => api.post('/auth/login', { password }).then(r => r.data)
export const verify   = ()         => api.get('/auth/verify', { headers: authHeader() }).then(r => r.data)

// ─── Bookings ────────────────────────────────────────────────
export const getBookings   = (params) => api.get('/bookings', { params }).then(r => r.data.data)
export const getBooking    = (id)     => api.get(`/bookings/${id}`).then(r => r.data.data)
export const createBooking = (data)   => api.post('/bookings', data).then(r => r.data.data)
export const updateBooking = (id, d)  => api.patch(`/bookings/${id}`, d).then(r => r.data.data)
export const deleteBooking = (id)     => api.delete(`/bookings/${id}`).then(r => r.data)
export const getStats      = ()       => api.get('/bookings/stats').then(r => r.data.data)
export const getAnalytics  = ()       => api.get('/bookings/analytics').then(r => r.data.data)

// ─── Drivers ─────────────────────────────────────────────────
export const getDrivers = () => api.get('/drivers').then(r => r.data.data)

// ─── Vehicles ────────────────────────────────────────────────
export const getVehicles = () => api.get('/vehicles').then(r => r.data.data)

// ─── AI ──────────────────────────────────────────────────────
export const aiChat = (message, history) => api.post('/ai/chat', { message, history }).then(r => r.data)

function authHeader() {
  const token = localStorage.getItem('pr_cabs_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}
