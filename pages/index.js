import { useState, useRef, useEffect } from 'react'
import { products, categories } from '../data/products'
import Head from 'next/head'

const s = {
  nav: { display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0.9rem 2rem', borderBottom:'0.5px solid rgba(0,0,0,0.1)', background:'#fff', position:'sticky', top:0, zIndex:100 },
  logo: { fontSize:16, fontWeight:600, display:'flex', alignItems:'center', gap:6, color:'#534AB7' },
  hero: { padding:'3rem 2rem 2rem', maxWidth:700, margin:'0 auto', textAlign:'center' },
  h1: { fontSize:32, fontWeight:700, marginBottom:'0.5rem', letterSpacing:'-0.5px', lineHeight:1.2 },
  subtitle: { fontSize:16, color:'#6b6b6b', marginBottom:'1.5rem' },
  searchRow: { display:'flex', gap:8, maxWidth:520, margin:'0 auto' },
  searchBox: { flex:1, display:'flex', alignItems:'center', gap:8, background:'#f7f7f5', border:'1px solid rgba(0,0,0,0.1)', borderRadius:12, padding:'10px 14px' },
  searchInput: { border:'none', background:'transparent', fontSize:14, outline:'none', flex:1, color:'#1a1a1a' },
  aiBtn: { display:'flex', alignItems:'center', gap:6, padding:'10px 16px', background:'#534AB7', color:'#fff', border:'none', borderRadius:12, fontSize:14, fontWeight:500, whiteSpace:'nowrap' },
  recBar: { margin:'1rem 2rem', padding:'10px 16px', background:'#f0f0fe', border:'1px solid #d0cef8', borderRadius:12, display:'flex', alignItems:'center', gap:10, maxWidth:860, marginLeft:'auto', marginRight:'auto' },
  section: { padding:'0 2rem 2rem', maxWidth:900, margin:'0 auto' },
  sectionHeader: { display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1rem' },
  sectionTitle: { fontSize:12, fontWeight:600, color:'#6b6b6b', textTransform:'uppercase', letterSpacing:'0.5px' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(190px, 1fr))', gap:12 },
  card: { background:'#fff', border:'1px solid rgba(0,0,0,0.08)', borderRadius:12, overflow:'hidden', cursor:'pointer', transition:'border-color 0.15s, transform 0.1s' },
  cardImg: { height:90, display:'flex', alignItems:'center', justifyContent:'center' },
  cardBody: { padding:'10px 12px' },
  cardName: { fontSize:13, fontWeight:600, marginBottom:3, lineHeight:1.4 },
  cardSource: { fontSize:11, color:'#6b6b6b', marginBottom:8, display:'flex', alignItems:'center', gap:4 },
  cardFooter: { display:'flex', alignItems:'center', justifyContent:'space-between' },
  price: { fontSize:14, fontWeight:700 },
  badge: { fontSize:10, padding:'2px 7px', borderRadius:6, background:'#EEEDFE', color:'#3C3489', fontWeight:500 },
  buyBtn: { display:'block', width:'calc(100% - 24px)', margin:'0 12px 12px', padding:'8px', background:'#534AB7', color:'#fff', border:'none', borderRadius:8, fontSize:12, fontWeight:500, textAlign:'center' },
  cats: { display:'flex', gap:8, flexWrap:'wrap', marginBottom:'1.25rem' },
  cat: { fontSize:12, padding:'5px 12px', borderRadius:20, border:'1px solid rgba(0,0,0,0.1)', background:'#fff', color:'#6b6b6b', cursor:'pointer' },
  catActive: { fontSize:12, padding:'5px 12px', borderRadius:20, border:'1px solid #534AB7', background:'#534AB7', color:'#fff', cursor:'pointer' },
  detailPanel: { margin:'0 2rem 1.5rem', background:'#fff', border:'1px solid rgba(0,0,0,0.1)', borderRadius:16, padding:'1.25rem 1.5rem', maxWidth:860, marginLeft:'auto', marginRight:'auto' },
  detailName: { fontSize:17, fontWeight:700, marginBottom:2 },
  detailSource: { fontSize:12, color:'#6b6b6b', marginBottom:'0.75rem' },
  aiDesc: { fontSize:14, color:'#444', lineHeight:1.7, marginBottom:'1rem', borderLeft:'3px solid #534AB7', paddingLeft:12 },
  detailActions: { display:'flex', gap:8 },
  ctaPrimary: { flex:1, padding:'10px', background:'#534AB7', color:'#fff', border:'none', borderRadius:8, fontSize:14, fontWeight:500, display:'flex', alignItems:'center', justifyContent:'center', gap:6 },
  ctaSecondary: { padding:'10px 16px', border:'1px solid rgba(0,0,0,0.1)', borderRadius:8, fontSize:14, background:'#fff', color:'#1a1a1a' },
  chatFloat: { position:'fixed', bottom:'1.5rem', right:'1.5rem', zIndex:200 },
  chatBtn: { width:52, height:52, borderRadius:'50%', background:'#534AB7', border:'none', color:'#fff', fontSize:22, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 2px 12px rgba(83,74,183,0.35)' },
  chatWindow: { position:'absolute', bottom:64, right:0, width:300, background:'#fff', border:'1px solid rgba(0,0,0,0.1)', borderRadius:16, overflow:'hidden', boxShadow:'0 4px 24px rgba(0,0,0,0.08)' },
  chatHeader: { padding:'12px 16px', borderBottom:'0.5px solid rgba(0,0,0,0.08)', display:'flex', alignItems:'center', gap:8 },
  chatMsgs: { padding:12, height:220, overflowY:'auto', display:'flex', flexDirection:'column', gap:8 },
  msgAI: { fontSize:13, lineHeight:1.5, padding:'8px 10px', borderRadius:10, maxWidth:'88%', background:'#f7f7f5', alignSelf:'flex-start' },
  msgUser: { fontSize:13, lineHeight:1.5, padding:'8px 10px', borderRadius:10, maxWidth:'88%', background:'#534AB7', color:'#fff', alignSelf:'flex-end' },
  chatInputRow: { display:'flex', gap:6, padding:'8px 12px', borderTop:'0.5px solid rgba(0,0,0,0.08)' },
  chatInput: { flex:1, border:'1px solid rgba(0,0,0,0.1)', borderRadius:8, padding:'7px 10px', fontSize:13, outline:'none' },
  chatSend: { background:'#534AB7', border:'none', borderRadius:8, padding:'7px 12px', color:'#fff', fontSize:16 },
  stats: { display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:10, padding:'0 2rem 1.5rem', maxWidth:900, margin:'0 auto' },
  stat: { background:'#fff', borderRadius:10, padding:'12px 14px', border:'1px solid rgba(0,0,0,0.07)' },
  statLabel: { fontSize:11, color:'#6b6b6b', marginBottom:3 },
  statVal: { fontSize:18, fontWeight:700 },
}

export default function Home() {
  const [activeCat, setActiveCat] = useState('todos')
  const [searchQ, setSearchQ] = useState('')
  const [detail, setDetail] = useState(null)
  const [aiDesc, setAiDesc] = useState('')
  const [descLoading, setDescLoading] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatHistory, setChatHistory] = useState([{ role: 'ai', text: '¡Hola! Soy tu asistente de compra. Dime qué necesitas y te recomiendo el producto perfecto.' }])
  const [chatMsg, setChatMsg] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [recText, setRecText] = useState('Tendencia esta semana: cursos de IA y automatización — subida del +340% en Udemy.')
  const chatEndRef = useRef(null)

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [chatHistory])

  const filtered = products.filter(p => {
    const matchCat = activeCat === 'todos' || p.category === activeCat
    const matchSearch = searchQ === '' || p.keywords.some(k => k.includes(searchQ.toLowerCase())) || p.name.toLowerCase().includes(searchQ.toLowerCase())
    return matchCat && matchSearch
  })

  async function openDetail(product) {
    setDetail(product)
    setAiDesc('Generando descripción con IA...')
    setDescLoading(true)
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'description', product }),
      })
      const data = await res.json()
      setAiDesc(data.text || product.shortDesc)
    } catch {
      setAiDesc(product.shortDesc)
    }
    setDescLoading(false)
  }

  async function sendChat() {
    if (!chatMsg.trim() || chatLoading) return
    const msg = chatMsg.trim()
    setChatMsg('')
    const newHistory = [...chatHistory, { role: 'user', text: msg }]
    setChatHistory(newHistory)
    setChatLoading(true)
    try {
      const apiHistory = newHistory.filter(m => m.role !== 'ai' || newHistory.indexOf(m) > 0).map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text }))
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'chat', message: msg, history: apiHistory.slice(-6) }),
      })
      const data = await res.json()
      setChatHistory(h => [...h, { role: 'ai', text: data.text || 'Un momento...' }])
    } catch {
      setChatHistory(h => [...h, { role: 'ai', text: 'Error de conexión. Intenta de nuevo.' }])
    }
    setChatLoading(false)
  }

  async function doSearch() {
    if (!searchQ.trim()) return
    setRecText('Buscando con IA: "' + searchQ + '"...')
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'recommendation', message: searchQ, product: products.map(p => p.name).join(', ') }),
      })
      const data = await res.json()
      setRecText(data.text || 'Aquí tienes los resultados más relevantes.')
    } catch {
      setRecText('Mostrando resultados para: ' + searchQ)
    }
  }

  return (
    <>
      <Head>
        <title>AffiliateAI — Los mejores productos digitales, curados por IA</title>
        <meta name="description" content="Descubre los mejores cursos, herramientas y libros digitales de productividad e IA. Recomendaciones personalizadas." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <nav style={s.nav}>
        <div style={s.logo}>
          ⚡ AffiliateAI
        </div>
        <div style={{ fontSize:12, color:'#6b6b6b', display:'flex', alignItems:'center', gap:6 }}>
          <span style={{ width:7, height:7, borderRadius:'50%', background:'#1D9E75', display:'inline-block' }}></span>
          IA activa
        </div>
      </nav>

      <div style={s.hero}>
        <h1 style={s.h1}>Los mejores productos de<br />productividad e IA</h1>
        <p style={s.subtitle}>La IA analiza cientos de opciones en Amazon, Udemy y Gumroad para recomendarte solo lo que funciona.</p>
        <div style={s.searchRow}>
          <div style={s.searchBox}>
            <span>🔍</span>
            <input
              style={s.searchInput}
              placeholder="¿Qué quieres aprender o mejorar?"
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && doSearch()}
            />
          </div>
          <button style={s.aiBtn} onClick={doSearch}>✨ Buscar</button>
        </div>
      </div>

      <div style={s.recBar}>
        <span style={{ width:8, height:8, borderRadius:'50%', background:'#1D9E75', flexShrink:0, display:'inline-block' }}></span>
        <span style={{ fontSize:13, color:'#3C3489' }}><strong>IA:</strong> {recText}</span>
      </div>

      <div style={s.stats}>
        <div style={s.stat}><div style={s.statLabel}>Productos curados</div><div style={s.statVal}>2,400+</div></div>
        <div style={s.stat}><div style={s.statLabel}>Comisión media</div><div style={s.statVal}>8–12%</div></div>
        <div style={s.stat}><div style={s.statLabel}>Fuentes</div><div style={s.statVal} >Amazon · Udemy · Gumroad</div></div>
      </div>

      <div style={s.section}>
        <div style={s.sectionHeader}>
          <span style={s.sectionTitle}>Catálogo</span>
          <span style={{ fontSize:13, color:'#6b6b6b' }}>{filtered.length} productos</span>
        </div>
        <div style={s.cats}>
          {categories.map(cat => (
            <button key={cat} style={activeCat === cat ? s.catActive : s.cat} onClick={() => setActiveCat(cat)}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
        <div style={s.grid}>
          {filtered.map(product => (
            <div key={product.id} style={s.card} onClick={() => openDetail(product)}>
              <div style={{ ...s.cardImg, background: product.color }}>
                <span style={{ fontSize:36 }}>
                  {product.icon === 'brain' && '🧠'}
                  {product.icon === 'code' && '💻'}
                  {product.icon === 'layout-dashboard' && '📋'}
                  {product.icon === 'robot' && '🤖'}
                  {product.icon === 'book' && '📚'}
                  {product.icon === 'chart-dots' && '📊'}
                  {product.icon === 'search' && '🔍'}
                  {product.icon === 'rocket' && '🚀'}
                </span>
              </div>
              <div style={s.cardBody}>
                <div style={s.cardName}>{product.name}</div>
                <div style={s.cardSource}>📦 {product.source}</div>
                <div style={s.cardFooter}>
                  <span style={s.price}>{product.price.toFixed(2)}€</span>
                  {product.tag && <span style={s.badge}>{product.tag}</span>}
                </div>
              </div>
              <button style={s.buyBtn} onClick={e => { e.stopPropagation(); window.open(product.affiliateUrl, '_blank') }}>
                Ver en {product.source} ↗
              </button>
            </div>
          ))}
        </div>
      </div>

      {detail && (
        <div style={s.detailPanel}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'0.75rem' }}>
            <div>
              <div style={s.detailName}>{detail.name}</div>
              <div style={s.detailSource}>Disponible en {detail.source} · {detail.price.toFixed(2)}€ · Comisión: {detail.commission}</div>
            </div>
            <button onClick={() => setDetail(null)} style={{ background:'none', border:'none', fontSize:20, color:'#6b6b6b', cursor:'pointer' }}>×</button>
          </div>
          <div style={s.aiDesc}>{descLoading ? '✨ Generando descripción con IA...' : aiDesc}</div>
          <div style={s.detailActions}>
            <button style={s.ctaPrimary} onClick={() => window.open(detail.affiliateUrl, '_blank')}>
              ↗ Ver en {detail.source}
            </button>
            <button style={s.ctaSecondary} onClick={() => setDetail(null)}>Cerrar</button>
          </div>
        </div>
      )}

      <div style={s.chatFloat}>
        {chatOpen && (
          <div style={s.chatWindow}>
            <div style={s.chatHeader}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:'#1D9E75', display:'inline-block' }}></span>
              <span style={{ fontSize:13, fontWeight:600 }}>Asistente de compra IA</span>
              <span onClick={() => setChatOpen(false)} style={{ marginLeft:'auto', cursor:'pointer', color:'#6b6b6b', fontSize:18, lineHeight:1 }}>×</span>
            </div>
            <div style={s.chatMsgs}>
              {chatHistory.map((m, i) => (
                <div key={i} style={m.role === 'ai' ? s.msgAI : s.msgUser}>{m.text}</div>
              ))}
              {chatLoading && <div style={s.msgAI}>✨ Pensando...</div>}
              <div ref={chatEndRef} />
            </div>
            <div style={s.chatInputRow}>
              <input
                style={s.chatInput}
                value={chatMsg}
                onChange={e => setChatMsg(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendChat()}
                placeholder="¿En qué te ayudo?"
              />
              <button style={s.chatSend} onClick={sendChat}>→</button>
            </div>
          </div>
        )}
        <button style={s.chatBtn} onClick={() => setChatOpen(o => !o)} aria-label="Abrir chat">
          💬
        </button>
      </div>

      <footer style={{ textAlign:'center', padding:'2rem', fontSize:12, color:'#6b6b6b', borderTop:'0.5px solid rgba(0,0,0,0.08)', marginTop:'1rem' }}>
        AffiliateAI · Algunos enlaces son de afiliado. Esto significa que ganamos una pequeña comisión sin coste adicional para ti.
      </footer>
    </>
  )
}
