import { useMemo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function useCountdown(days = 2) {
  const [left, setLeft] = useState(days * 86400 + 14 * 3600 + 36 * 60)
  useEffect(() => { const t = setInterval(() => setLeft(s => Math.max(0, s - 1)), 1000); return () => clearInterval(t) }, [])
  const d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60
  return [d, h, m, s].map(n => String(n).padStart(2, '0'))
}

export function Navbar({ brand, links, cart, wish, dark, accent }) {
  const [open, setOpen] = useState(false)
  return (
    <header className={`sticky top-0 z-50 backdrop-blur-xl ${dark ? 'bg-black/80 text-white border-b border-white/10' : 'bg-white/85 text-neutral-900 border-b border-neutral-200'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4">
        <a href="#top" className="text-2xl font-black tracking-tight">{brand}<span style={{ color: accent }}>.</span></a>
        <nav className="hidden gap-7 text-sm font-semibold md:flex">{links.map(l => <a key={l} href="#shop" className="hover:opacity-60">{l}</a>)}</nav>
        <div className="flex items-center gap-2 text-sm font-bold">
          <a href="#shop" className={`rounded-full px-3 py-1.5 ${dark ? 'bg-white/10' : 'bg-neutral-100'}`}>♡</a>
          <a href="#shop" className="rounded-full px-3 py-1.5 text-white" style={{ background: accent }}>🛍</a>
          <button onClick={() => setOpen(!open)} className="rounded-full px-3 py-1.5 md:hidden" aria-label="Menu">☰</button>
        </div>
      </div>
      {open && <nav className="flex flex-col gap-1 px-5 pb-4 font-semibold md:hidden">{links.map(l => <a key={l} href="#shop" onClick={() => setOpen(false)} className="py-2">{l}</a>)}</nav>}
    </header>
  )
}

export function Shop({ items, cats, accent, dark, labels, currency }) {
  const [cat, setCat] = useState(cats[0]); const [q, setQ] = useState(''); const [sort, setSort] = useState('featured')
  const [cart, setCart] = useState({}); const [wish, setWish] = useState(new Set()); const [toast, setToast] = useState('')
  const shown = useMemo(() => {
    let list = items.filter(i => (cat === cats[0] || i.cat === cat) && (i.name || i.title).toLowerCase().includes(q.toLowerCase()))
    if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [cat, q, sort])
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = Object.entries(cart).reduce((a, [id, n]) => a + items.find(i => i.id == id).price * n, 0)
  const add = i => { setCart(c => ({ ...c, [i.id]: (c[i.id] || 0) + 1 })); setToast(labels.added); setTimeout(() => setToast(''), 1800) }
  const toggleWish = id => setWish(w => { const n = new Set(w); n.has(id) ? n.delete(id) : n.add(id); return n })
  return (
    <section id="shop" className="mx-auto max-w-7xl px-5 py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-black uppercase tracking-[.25em]" style={{ color: accent }}>{labels.kicker}</p>
        <h2 className="mt-2 text-3xl font-black sm:text-4xl">{labels.title}</h2><p className="mt-2 opacity-70">{labels.sub}</p></div>
        {count > 0 && <div className="rounded-2xl px-5 py-3 font-black text-white" style={{ background: accent }}>{labels.cart}: {count} · {total.toLocaleString()} {currency}</div>}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {cats.map(c => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${cat === c ? 'text-white' : dark ? 'bg-white/10 hover:bg-white/20' : 'bg-neutral-100 hover:bg-neutral-200'}`} style={cat === c ? { background: accent } : {}}>{c}</button>)}
        <input value={q} onChange={e => setQ(e.target.value)} placeholder={labels.search} className={`min-w-0 flex-1 rounded-full px-4 py-2 text-sm outline-none sm:max-w-56 ${dark ? 'bg-white/10 placeholder:text-neutral-400' : 'bg-neutral-100'}`} />
        <select value={sort} onChange={e => setSort(e.target.value)} className={`rounded-full px-4 py-2 text-sm font-semibold outline-none ${dark ? 'bg-neutral-900' : 'bg-neutral-100'}`}>
          <option value="featured">{labels.featured}</option><option value="low">{labels.low}</option><option value="high">{labels.high}</option><option value="rating">{labels.top}</option>
        </select>
      </div>
      <motion.div layout className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence>{shown.map(i => (
          <motion.article layout key={i.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} viewport={{ once: true }} className={`group overflow-hidden rounded-3xl ${dark ? 'bg-neutral-900' : 'bg-white shadow-sm ring-1 ring-neutral-200'}`}>
            <div className="relative overflow-hidden"><img src={i.img} alt={i.name || i.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              {i.badge && <span className="absolute start-3 top-3 rounded-full px-3 py-1 text-xs font-black text-white" style={{ background: accent }}>{i.badge}</span>}
              <button onClick={() => toggleWish(i.id)} aria-label="Wishlist" className="absolute end-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-neutral-900">{wish.has(i.id) ? '♥' : '♡'}</button></div>
            <div className="p-5"><p className="text-xs font-bold uppercase tracking-wider opacity-50">{i.cat}{i.author ? ` · ${i.author}` : ''}</p>
              <h3 className="mt-1 font-black leading-snug">{i.name || i.title}</h3>
              <p className="mt-1 text-sm" style={{ color: accent }}>{'★'.repeat(Math.round(i.rating))} <span className="opacity-60">{i.rating.toFixed(1)}</span></p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="font-black">{i.price.toLocaleString()} {currency} <s className="text-sm font-medium opacity-40">{i.old.toLocaleString()}</s></p>
                <button onClick={() => add(i)} className="rounded-full px-4 py-2 text-sm font-black text-white transition hover:opacity-85" style={{ background: accent }}>{labels.add}{cart[i.id] ? ` (${cart[i.id]})` : ''}</button>
              </div></div>
          </motion.article>))}</AnimatePresence>
      </motion.div>
      {shown.length === 0 && <p className="py-16 text-center opacity-60">{labels.empty}</p>}
      <AnimatePresence>{toast && <motion.div initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} className="fixed bottom-6 start-1/2 z-50 -translate-x-1/2 rounded-full bg-neutral-950 px-6 py-3 font-bold text-white shadow-xl rtl:translate-x-1/2">{toast}</motion.div>}</AnimatePresence>
    </section>
  )
}

export function Reviews({ title, items, accent, dark }) {
  return (<section className={`py-16 ${dark ? 'bg-neutral-900/60' : 'bg-neutral-100'}`}><div className="mx-auto max-w-7xl px-5">
    <h2 className="text-3xl font-black sm:text-4xl">{title}</h2>
    <div className="mt-8 grid gap-5 md:grid-cols-3">{items.map((r, i) => (
      <motion.figure key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }} className={`rounded-3xl p-6 ${dark ? 'bg-neutral-950' : 'bg-white'}`}>
        <p style={{ color: accent }}>★★★★★</p><blockquote className="mt-3 leading-7">“{r.text}”</blockquote>
        <figcaption className="mt-4 text-sm font-bold">{r.name} <span className="font-medium opacity-50">· {r.place}</span></figcaption>
      </motion.figure>))}</div></div></section>)
}

export function Newsletter({ title, sub, placeholder, button, accent }) {
  const [done, setDone] = useState(false)
  return (<section className="mx-auto max-w-7xl px-5 py-16"><div className="rounded-[2rem] px-6 py-12 text-center text-white" style={{ background: accent }}>
    <h2 className="text-3xl font-black sm:text-4xl">{title}</h2><p className="mx-auto mt-3 max-w-xl opacity-90">{sub}</p>
    {done ? <p className="mt-6 text-xl font-black">✓</p> : (
      <form onSubmit={e => { e.preventDefault(); setDone(true) }} className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row">
        <input required type="email" placeholder={placeholder} className="min-w-0 flex-1 rounded-full px-5 py-3 text-neutral-900 outline-none" />
        <button className="rounded-full bg-neutral-950 px-6 py-3 font-black text-white">{button}</button></form>)}
  </div></section>)
}
