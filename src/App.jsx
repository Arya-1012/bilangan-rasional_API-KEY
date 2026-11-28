import { useState } from 'react'
import { MODULES } from './data.js'
import Chatbot from './Chatbot.jsx'

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} }

// Menampilkan "3/4" sebagai pecahan bersusun
const Fr = ({ t }) => t.split(/(-?\d+\/\d+)/).map((p, i) => {
  const m = p.match(/^(-?)(\d+)\/(\d+)$/)
  return m ? <span key={i} className="fr">{m[1] && '−'}<span className="fc"><i>{m[2]}</i><i>{m[3]}</i></span></span> : p
})

const val = (s) => {
  s = s.trim().replace(',', '.').replace('−', '-')
  const m = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/)
  if (m) return +m[2] ? +m[1] / +m[2] : NaN
  return /^-?\d+(\.\d+)?$/.test(s) ? +s : NaN
}

function NumberLine({ pts }) {
  const x = (v) => 50 + (v + 3) * 83.3
  return (
    <svg viewBox="0 0 600 120" className="nl" role="img" aria-label="Garis bilangan">
      <line x1="20" y1="60" x2="580" y2="60" stroke="#1F2A5C" strokeWidth="3" strokeLinecap="round" />
      {[-3, -2, -1, 0, 1, 2, 3].map((n) => (
        <g key={n}><line x1={x(n)} y1="52" x2={x(n)} y2="68" stroke="#1F2A5C" strokeWidth="2" />
          <text x={x(n)} y="92" textAnchor="middle" fontSize="15" fill="#5b6490">{n}</text></g>
      ))}
      {pts.map(([v, l], i) => (
        <g key={i}><circle cx={x(v)} cy="60" r="9" fill="#FFC93C" stroke="#1F2A5C" strokeWidth="2.5" />
          <text x={x(v)} y={i % 2 ? 112 : 34} textAnchor="middle" fontSize="15" fontWeight="800" fill="#1F2A5C">{l}</text></g>
      ))}
    </svg>
  )
}

function Login({ onDone }) {
  const [f, setF] = useState({ nama: '', kelas: '', sekolah: '' })
  const [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const go = (e) => {
    e.preventDefault()
    if (!f.nama.trim() || !f.kelas || !f.sekolah.trim()) return setErr('Lengkapi nama, kelas, dan asal sekolah dulu ya.')
    onDone({ ...f, nama: f.nama.trim(), sekolah: f.sekolah.trim() })
  }
  return (
    <main className="center">
      <form className="card login" onSubmit={go}>
        <div className="logo">½</div>
        <h1>Jelajah Bilangan Rasional</h1>
        <p>Isi dulu data dirimu, lalu mulai belajar dengan santai.</p>
        <label>Nama lengkap<input value={f.nama} onChange={set('nama')} placeholder="Contoh: Dina Pratiwi" autoComplete="name" /></label>
        <label>Kelas<select value={f.kelas} onChange={set('kelas')}><option value="">Pilih kelas</option><option>VII</option><option>VIII</option><option>IX</option></select></label>
        <label>Asal sekolah<input value={f.sekolah} onChange={set('sekolah')} placeholder="Contoh: SMP Negeri 1" /></label>
        {err && <div className="msg no" role="alert">{err}</div>}
        <button className="btn" type="submit">Mulai belajar</button>
      </form>
    </main>
  )
}

function Lesson({ m, onQuiz, onBack }) {
  const [i, setI] = useState(0)
  const s = m.steps[i]
  const last = i === m.steps.length - 1
  return (
    <main className="wrap">
      <button className="link" onClick={onBack}>← Menu</button>
      <div className="card">
        <div className="prog"><span style={{ width: `${((i + 1) / m.steps.length) * 100}%` }} /></div>
        <small>Langkah {i + 1} dari {m.steps.length}</small>
        <h2>{s.h}</h2>
        {s.p.map((t, k) => <p key={k}><Fr t={t} /></p>)}
        {s.nl && <NumberLine pts={s.nl} />}
        <div className="row">
          <button className="btn ghost" disabled={!i} onClick={() => setI(i - 1)}>Kembali</button>
          {last ? <button className="btn" onClick={onQuiz}>Latihan soal</button> : <button className="btn" onClick={() => setI(i + 1)}>Lanjut</button>}
        </div>
      </div>
    </main>
  )
}

function Quiz({ m, onFinish, onBack }) {
  const [i, setI] = useState(0)
  const [v, setV] = useState('')
  const [h, setH] = useState(0)
  const [st, setSt] = useState('')
  const [score, setScore] = useState(0)
  const [end, setEnd] = useState(false)
  const q = m.quiz[i]
  const check = (e) => {
    e.preventDefault()
    if (Math.abs(val(v) - val(q.a)) < 1e-6) { setSt('ok'); if (!h) setScore(score + 1) } else setSt('no')
  }
  const next = () => {
    if (i + 1 === m.quiz.length) { setEnd(true); onFinish() } else { setI(i + 1); setV(''); setH(0); setSt('') }
  }
  if (end) return (
    <main className="center"><div className="card tc">
      <div className="logo">🎉</div><h2>Modul selesai!</h2>
      <p>Benar tanpa petunjuk: {score} dari {m.quiz.length} soal.</p>
      <button className="btn" onClick={onBack}>Kembali ke menu</button>
    </div></main>
  )
  const done = st === 'ok' || st === 'show'
  return (
    <main className="wrap">
      <button className="link" onClick={onBack}>← Menu</button>
      <div className="card">
        <span className={`tag ${q.lv}`}>{q.lv}</span> <small>Soal {i + 1} dari {m.quiz.length}</small>
        <h2 className="q"><Fr t={q.q} /></h2>
        <form onSubmit={check} className="row">
          <input value={v} onChange={(e) => setV(e.target.value)} disabled={done} placeholder="Jawabanmu (contoh: 3/4 atau 0,75)" aria-label="Jawaban" />
          <button className="btn" disabled={done || !v.trim()}>Periksa</button>
        </form>
        {q.hints.slice(0, h).map((t, k) => <div key={k} className="msg hint">💡 <Fr t={t} /></div>)}
        {st === 'no' && <div className="msg no">Belum tepat. Hitung ulang dari awal, atau minta petunjuk.</div>}
        {st === 'ok' && <div className="msg ok">Benar, kerja bagus! 🌟</div>}
        {done && <div className="msg exp"><b>Pembahasan:</b> <Fr t={q.ex} /></div>}
        <div className="row">
          {!done && <button className="btn ghost" disabled={h >= q.hints.length} onClick={() => setH(h + 1)}>Minta petunjuk ({h}/{q.hints.length})</button>}
          {!done && <button className="btn ghost" onClick={() => setSt('show')}>Lihat jawaban</button>}
          {done && <button className="btn" onClick={next}>{i + 1 === m.quiz.length ? 'Selesai' : 'Soal berikutnya'}</button>}
        </div>
      </div>
    </main>
  )
}

export default function App() {
  const [user, setUser] = useState(() => load('user', null))
  const [done, setDone] = useState(() => load('done', []))
  const [view, setView] = useState({ n: 'home' })
  const m = MODULES[view.i]
  const finish = () => { const d = [...new Set([...done, m.id])]; setDone(d); save('done', d) }
  if (!user) return <Login onDone={(u) => { save('user', u); setUser(u) }} />
  const bot = <Chatbot key={user.nama} user={user} topik={m ? m.title : 'Menu utama'} />
  if (view.n === 'lesson') return <><Lesson m={m} onBack={() => setView({ n: 'home' })} onQuiz={() => setView({ n: 'quiz', i: view.i })} />{bot}</>
  if (view.n === 'quiz') return <><Quiz m={m} onFinish={finish} onBack={() => setView({ n: 'home' })} />{bot}</>
  return (
    <><main className="wrap">
      <header className="top">
        <div><h1>Halo, {user.nama.split(' ')[0]}! 👋</h1><p>{user.kelas} · {user.sekolah}</p></div>
        <button className="link" onClick={() => { save('user', null); setUser(null) }}>Keluar</button>
      </header>
      <div className="meter">Selesai {done.length} dari {MODULES.length} modul</div>
      <div className="grid">
        {MODULES.map((x, i) => (
          <button key={x.id} className={`card menu ${done.includes(x.id) ? 'done' : ''}`} onClick={() => setView({ n: 'lesson', i })}>
            <span className="ico">{x.icon}</span><b>{x.title}</b><span>{x.sub}</span>
            {done.includes(x.id) && <em>✓ Selesai</em>}
          </button>
        ))}
      </div>
      <footer>Dikembangkan oleh Arya Kusmana Anas</footer>
    </main>{bot}</>
  )
}
