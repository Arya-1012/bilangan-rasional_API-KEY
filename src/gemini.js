// Pengaturan model: ubah lewat file .env.local (VITE_GEMINI_MODEL) tanpa mengubah kode.
export const MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.6-flash'
const KEY = (import.meta.env.VITE_GEMINI_API_KEY || '').trim()

const friendly = (status, body) => {
  const msg = body?.error?.message || ''
  if (status === 429) return 'Kuota Gemini sedang habis atau terlalu banyak permintaan. Tunggu sebentar lalu coba lagi ya.'
  if (status === 404) return `Model "${MODEL}" tidak ditemukan. Cek nama model di file .env.local.`
  if (status === 401 || status === 403 || /api key/i.test(msg)) return 'API key tidak valid atau tidak punya izin. Cek VITE_GEMINI_API_KEY di file .env.local.'
  if (status >= 500) return 'Server Gemini sedang sibuk. Coba lagi beberapa saat lagi.'
  return 'Maaf, ada kendala saat menghubungi Gemini. Coba lagi ya.'
}

// history: [{role:'user'|'model', text}] dan harus diakhiri giliran 'user'
export async function askGemini(history, system) {
  if (!KEY) throw new Error('API key belum diisi. Isi VITE_GEMINI_API_KEY di file .env.local lalu jalankan ulang npm run dev.')
  let res
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: history.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
        generationConfig: { maxOutputTokens: 2048 },
      }),
    })
  } catch {
    throw new Error('Tidak bisa terhubung ke internet. Periksa koneksimu lalu coba lagi.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(friendly(res.status, data))
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim()
  if (!text) throw new Error('Kak Rasi belum bisa menjawab yang ini. Coba tulis pertanyaanmu dengan kalimat lain ya.')
  return text
}
