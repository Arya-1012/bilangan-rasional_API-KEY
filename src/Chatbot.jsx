import { useEffect, useRef, useState } from 'react'
import { askGemini } from './gemini.js'
import { BOT_NAME, buildSystemPrompt } from './prompt.js'

const sapaan = (u) => ({ role: 'model', ui: true, text: `Halo, ${u?.nama?.split(' ')[0] ?? 'Kak'}! Aku ${BOT_NAME} 👋 Aku temenin kamu belajar bilangan rasional. Aku nggak akan langsung kasih jawaban, tapi kita cari bareng pelan-pelan ya. Soal mana yang mau kamu coba?` })

const fmt = (text) => text.split(/(\*\*[^*]+\*\*|-?\d+\/\d+)/).map((p, i) => {
  if (/^\*\*/.test(p)) return <b key={i}>{p.slice(2, -2)}</b>
  const m = p.match(/^(-?)(\d+)\/(\d+)$/)
  return m ? <span key={i} className="fr">{m[1] && '−'}<span className="fc"><i>{m[2]}</i><i>{m[3]}</i></span></span> : p
})

export default function Chatbot({ user, topik }) {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState(() => [sapaan(user)])
  const [v, setV] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const end = useRef(null)
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [msgs, busy, open])

  const send = async (e) => {
    e?.preventDefault()
    const text = v.trim()
    if (!text || busy) return
    const next = [...msgs, { role: 'user', text }]
    setMsgs(next); setV(''); setErr(''); setBusy(true)
    try {
      const history = next.filter((m) => !m.ui).slice(-20)
      const reply = await askGemini(history, buildSystemPrompt(user, topik))
      setMsgs([...next, { role: 'model', text: reply }])
    } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  const onKey = (e) => { if (e.key === 'Enter' && !e.shiftKey) send(e) }

  return (
    <>
      {!open && <button className="fab" onClick={() => setOpen(true)} aria-label={`Tanya ${BOT_NAME}`}><span>💬</span><b>Tanya {BOT_NAME}</b></button>}
      {open && (
        <section className="chat" role="dialog" aria-label={`Chat ${BOT_NAME}`}>
          <header>
            <div className="av">½</div>
            <div><b>{BOT_NAME}</b><small>Teman belajarmu</small></div>
            <button title="Bersihkan percakapan" onClick={() => { setMsgs([sapaan(user)]); setErr('') }}>🗑️</button>
            <button title="Tutup" onClick={() => setOpen(false)}>✕</button>
          </header>
          <div className="log" aria-live="polite">
            {msgs.map((m, i) => <div key={i} className={`bub ${m.role}`}>{fmt(m.text)}</div>)}
            {busy && <div className="bub model typing" aria-label="Sedang mengetik"><i /><i /><i /></div>}
            {err && <div className="msg no" role="alert">{err}</div>}
            <div ref={end} />
          </div>
          <form onSubmit={send}>
            <textarea rows={1} value={v} onChange={(e) => setV(e.target.value)} onKeyDown={onKey} placeholder="Tulis pertanyaan atau langkahmu…" aria-label="Pesan" />
            <button className="btn" disabled={busy || !v.trim()}>Kirim</button>
          </form>
        </section>
      )}
    </>
  )
}
