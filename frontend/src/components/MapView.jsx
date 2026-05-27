import { useEffect, useRef } from 'react'
import L from 'leaflet'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const mkIcon = (color, glow) => L.divIcon({
  className: '',
  html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 0 12px ${glow}"></div>`,
  iconAnchor: [8, 8],
})

async function geocode(q) {
  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q + ', India')}&format=json&limit=1`
    const res  = await fetch(url, { headers: { 'Accept-Language': 'en' } })
    const data = await res.json()
    if (data.length) return [parseFloat(data[0].lat), parseFloat(data[0].lon)]
  } catch {}
  return null
}

export default function MapView({ pickup, destination, height = '280px' }) {
  const mapRef         = useRef(null)
  const instanceRef    = useRef(null)
  const layersRef      = useRef([])

  useEffect(() => {
    if (!mapRef.current || instanceRef.current) return
    instanceRef.current = L.map(mapRef.current, { center: [28.6139, 77.209], zoom: 11, zoomControl: true, attributionControl: false })
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { maxZoom: 19 }).addTo(instanceRef.current)
    return () => {}
  }, [])

  useEffect(() => {
    const map = instanceRef.current
    if (!map) return
    layersRef.current.forEach(l => map.removeLayer(l))
    layersRef.current = []

    ;(async () => {
      const pins = []
      if (pickup?.length > 3) {
        const c = await geocode(pickup)
        if (c) {
          const m = L.marker(c, { icon: mkIcon('#22c55e', 'rgba(34,197,94,0.7)') }).addTo(map)
            .bindPopup(`<strong style="color:#22c55e">Pickup</strong><br>${pickup}`)
          layersRef.current.push(m)
          pins.push(c)
        }
      }
      if (destination?.length > 3) {
        const c = await geocode(destination)
        if (c) {
          const m = L.marker(c, { icon: mkIcon('#ef4444', 'rgba(239,68,68,0.7)') }).addTo(map)
            .bindPopup(`<strong style="color:#ef4444">Destination</strong><br>${destination}`)
          layersRef.current.push(m)
          pins.push(c)
        }
      }
      if (pins.length === 2) {
        const line = L.polyline(pins, { color: '#f59e0b', weight: 3, dashArray: '10 6', opacity: 0.85 }).addTo(map)
        layersRef.current.push(line)
        map.fitBounds(L.latLngBounds(pins), { padding: [50, 50] })
      } else if (pins.length === 1) {
        map.setView(pins[0], 13)
      }
    })()
  }, [pickup, destination])

  return (
    <div style={{ height, borderRadius: '0.875rem', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div ref={mapRef} style={{ height: '100%', width: '100%' }} />
    </div>
  )
}
