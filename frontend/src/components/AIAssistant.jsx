import { useState, useRef, useEffect } from 'react'
import { aiChat } from '../api'
import { Send, X, Bot, Minimize2 } from 'lucide-react'

const INITIAL = [{ role: 'assistant', content: "Hi! I'm your PR Cabs Assistant 🚗\nAsk me anything about fares, booking, or our services!" }]

const SUGGESTIONS = ['What are your fares?', 'How to book a ride?', 'Do you have SUVs?', 'Airport pickup?']

export default function AIAssistant() {
  const [open, setOpen]         = useState(false)
  const [msgs, setMsgs]         = useState(INITIAL)
  const [input, setInput]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [minimized, setMin]     = useState(false)
  const bottomRef               = useRef(null)

  useEffect(() => {
    if (open && !minimized) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, open, minimized])

  const send = async (text) => {
    const msg = (text || input).trim()
    if (!msg || loading) return
    setInput('')
    setMsgs(prev => [...prev, { role: 'user', content: msg }])
    setLoading(true)
    try {
      const history = msgs.map(m => ({ role: m.role, content: m.content }))
      const { reply } = await aiChat(msg, history)
      setMsgs(prev => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMsgs(prev => [...prev, { role: 'assistant', content: 'Sorry, I\'m having trouble connecting. Please try again!' }])
    } finally { setLoading(false) }
  }

  return (
    <>
      {/* Floating trigger button */}
      <button onClick={() => { setOpen(true); setMin(false) }}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center text-xl transition-all duration-300 ${open ? 'scale-0 opacity-0' : 'scale-100 opacity-100'} bg-yellow-400 hover:bg-yellow-300 text-black hover:scale-110`}
        title="Chat with PR Cabs AI">
        🚗
      </button>

      {/* Chat window */}
      {open && (
        <div className={`fixed bottom-6 right-6 z-50 w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl border border-white/10 transition-all duration-300 ${minimized ? 'h-14' : 'h-[480px]'} flex flex-col`}
          style={{ background: 'rgba(8,4,25,0.97)', backdropFilter: 'blur(20px)' }}>

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.6), rgba(245,158,11,0.2))' }}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-yellow-400/20 border border-yellow-400/30 flex items-center justify-center text-base">🚗</div>
              <div>
                <p className="text-sm font-bold">PR Cabs Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-xs text-gray-400">Online • AI Powered</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => setMin(!minimized)} className="p-1.5 hover:bg-white/10 rounded-lg transition"><Minimize2 className="h-3.5 w-3.5 text-gray-400" /></button>
              <button onClick={() => setOpen(false)} className="p-1.5 hover:bg-white/10 rounded-lg transition"><X className="h-3.5 w-3.5 text-gray-400" /></button>
            </div>
          </div>

          {!minimized && (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {msgs.map((m, i) => (
                  <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {m.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-full bg-yellow-400/15 flex items-center justify-center text-sm flex-shrink-0 mt-0.5">🚗</div>
                    )}
                    <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-yellow-400 text-black font-medium rounded-br-sm'
                        : 'bg-white/10 text-white rounded-bl-sm'
                    }`}>{m.content}</div>
                  </div>
                ))}
                {loading && (
                  <div className="flex gap-2 items-center">
                    <div className="w-7 h-7 rounded-full bg-yellow-400/15 flex items-center justify-center text-sm">🚗</div>
                    <div className="bg-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center">
                      {[0,1,2].map(i => <span key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${i*0.15}s` }}></span>)}
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Quick suggestions */}
              <div className="px-3 pb-2 flex gap-2 overflow-x-auto flex-shrink-0">
                {SUGGESTIONS.map(s => (
                  <button key={s} onClick={() => send(s)}
                    className="whitespace-nowrap text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-yellow-400/30 transition flex-shrink-0">
                    {s}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="p-3 border-t border-white/10 flex gap-2 flex-shrink-0">
                <input value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
                  placeholder="Ask about fares, routes, booking..."
                  className="flex-1 bg-white/8 border border-white/10 rounded-xl px-3 py-2 text-sm text-black placeholder-gray-500 focus:outline-none focus:border-yellow-400/40 transition" />
                <button onClick={() => send()}
                  disabled={!input.trim() || loading}
                  className="w-9 h-9 rounded-xl bg-yellow-400 text-black flex items-center justify-center disabled:opacity-40 hover:bg-yellow-300 transition flex-shrink-0">
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  )
}
