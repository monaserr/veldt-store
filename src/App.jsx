import { motion } from 'framer-motion'
import Footer from './components/Footer.jsx'
import { Navbar, Shop, Reviews, Newsletter, useCountdown } from './components/Shop.jsx'
import { products, cats } from './data.js'

const ACCENT = '#e10600'
export default function App() {
  const [d, h, m, s] = useCountdown(2)
  return (
    <div id="top" className="min-h-screen bg-neutral-950 font-sans text-white">
      <div className="overflow-hidden bg-[#e10600] py-2 text-center text-xs font-black uppercase tracking-[.2em]">Free shipping over 2,000 EGP · Code VELDT10 for 10% off</div>
      <Navbar brand="VELDT" links={['Shop', 'The Drop', 'Why VELDT']} dark accent={ACCENT} />
      <section className="relative overflow-hidden">
        <img src="images/1.jpg" alt="VELDT store" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:py-32">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-xs font-black uppercase tracking-[.3em] text-red-500">New Season · SS26</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }} className="mt-4 max-w-3xl text-5xl font-black uppercase leading-[.95] sm:text-7xl">Wear the street loud.</motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }} className="mt-5 max-w-xl text-lg text-neutral-300">Heavyweight fabrics, oversized cuts and pieces built to be lived in. Designed in Cairo, worn everywhere.</motion.p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shop" className="rounded-full bg-[#e10600] px-7 py-3.5 font-black">Shop the collection</a>
            <a href="#drop" className="rounded-full border border-white/30 px-7 py-3.5 font-black">This week's drop ↓</a>
          </div>
          <div className="mt-14 flex flex-wrap gap-8">{[['48k+', 'customers'], ['4.9★', 'avg. rating'], ['27', 'governorates']].map(([n, l]) => (
            <div key={l}><p className="text-3xl font-black">{n}</p><p className="text-sm text-neutral-400">{l}</p></div>))}</div>
        </div>
      </section>
      <div className="overflow-hidden border-y border-white/10 py-3"><div className="animate-marquee flex w-max gap-8 whitespace-nowrap text-sm font-black uppercase tracking-[.25em] text-neutral-500">
        {Array(2).fill(['SS26 Lookbook', 'Shot on location · Cairo', 'Heavyweight 400gsm', 'Limited drops', 'Cash on delivery']).flat().map((t, i) => <span key={i}>{t} ✦</span>)}</div></div>
      <Shop items={products} cats={cats} accent={ACCENT} dark currency="EGP" labels={{ kicker: 'The Collection', title: 'Limited drop', sub: 'Search, filter and sort the SS26 pieces.', search: 'Search pieces…', featured: 'Featured', low: 'Price: Low to High', high: 'Price: High to Low', top: 'Top Rated', add: 'Add +', added: 'Added to bag ✓', cart: 'Your bag', empty: 'No pieces match your search.' }} />
      <section id="drop" className="mx-auto max-w-7xl px-5 pb-16">
        <div className="grid overflow-hidden rounded-[2rem] bg-neutral-900 lg:grid-cols-2">
          <img src="images/4.jpg" alt="Noir Parfum drop" className="h-72 w-full object-cover lg:h-full" />
          <div className="p-8 sm:p-12">
            <p className="text-xs font-black uppercase tracking-[.3em] text-red-500">Limited drop</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Noir Parfum 100ml</h2>
            <p className="mt-3 leading-7 text-neutral-400">Oud, black pepper and amber. One batch, numbered bottles — when the timer ends, it's gone for the season.</p>
            <div className="mt-6 flex gap-3">{[[d, 'Days'], [h, 'Hours'], [m, 'Mins'], [s, 'Secs']].map(([n, l]) => (
              <div key={l} className="rounded-2xl bg-neutral-950 px-4 py-3 text-center"><p className="text-2xl font-black">{n}</p><p className="text-xs text-neutral-500">{l}</p></div>))}</div>
            <a href="#shop" className="mt-7 inline-block rounded-full bg-[#e10600] px-7 py-3.5 font-black">Shop the drop — 2,450 EGP</a>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-16 sm:grid-cols-2 lg:grid-cols-4">
        {[['🚚', 'Fast delivery', '2–4 working days anywhere in Egypt, free on orders over 2,000 EGP.'], ['↩️', '14-day returns', 'Changed your mind? Free returns and instant exchange within 14 days.'], ['💵', 'Cash on delivery', 'Pay cash, card, or in 4 interest-free instalments at checkout.'], ['🧵', 'Heavyweight fabric', '400gsm cotton and reinforced stitching on every core piece.']].map(([icon, t, d2]) => (
          <motion.div key={t} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl bg-neutral-900 p-6">
            <p className="text-3xl">{icon}</p><h3 className="mt-3 font-black">{t}</h3><p className="mt-2 text-sm leading-6 text-neutral-400">{d2}</p></motion.div>))}
      </section>
      <Reviews dark accent={ACCENT} title="Worn loud, rated loud" items={[
        { text: 'The hoodie weight is unreal for the price. Washed it ten times, still boxy.', name: 'Omar K.', place: 'Nasr City' },
        { text: 'Ordered Tuesday night, wearing it Thursday in Alexandria. Sizing is true oversized.', name: 'Salma R.', place: 'Alexandria' },
        { text: 'Noir Parfum gets me stopped and asked about it. Numbered bottle is a nice touch.', name: 'Youssef A.', place: 'Giza' }]} />
      <Newsletter accent={ACCENT} title="Get the drop first" sub="One email per drop. Early access links, restock alerts, nothing else." placeholder="you@email.com" button="Join the list" />
      <Footer dark brand="VELDT" tag="Cairo streetwear — heavyweight fabrics, oversized cuts, limited drops." links={[
        { h: 'Shop', items: ['Hoodies', 'Tees', 'Jackets', 'Sneakers'] }, { h: 'Help', items: ['Shipping', 'Returns', 'Size guide', 'Contact'] }, { h: 'Brand', items: ['Lookbook', 'Stores', 'Careers'] }]} />
    </div>
  )
}
