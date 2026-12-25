const GH = 'https://github.com/monaserr'
const LI = 'https://www.linkedin.com/in/mohamed-nasser-9588a533b'
const GithubIcon = () => (<svg viewBox="0 0 16 16" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>)
const LinkedinIcon = () => (<svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z"/></svg>)
const Socials = ({brand, btn}) => (<div className="mt-6 flex gap-3">
  {[[GH,'GitHub',<GithubIcon key="g"/>],[LI,'LinkedIn',<LinkedinIcon key="l"/>]].map(([href,label,icon])=>(
    <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${brand} on ${label}`} className={btn}>{icon}</a>))}
  <button type="button" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top" className={btn}>↑</button>
</div>)
const Col = ({col, hCls, aCls, bar}) => (<nav aria-label={col.h}><h4 className={hCls}>{bar}{col.h}</h4>
  <ul className="mt-5 space-y-3 text-sm font-semibold">{col.items.map(([label,href])=>(
    <li key={label}><a href={href} className={aCls}>{label}</a></li>))}</ul></nav>)
const COLUMNS=[
 {h:'Shop',items:[['Hoodies','#shop'],['Tees','#shop'],['Jackets','#shop'],['Sneakers','#shop']]},
 {h:'Explore',items:[['The Collection','#shop'],["This week's drop",'#drop'],['Noir Parfum 100ml','#drop'],['Back to top','#top']]},
 {h:'Why VELDT',items:[['400gsm heavyweight','#top'],['14-day returns','#top'],['Cash on delivery','#top'],['Free shipping 2,000+ EGP','#top']]},
]
export default function Footer({brand='VELDT',tag}){return(
<footer className="relative overflow-hidden border-t-4 border-[#e10600] bg-neutral-950 text-neutral-400">
 <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-10 pt-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
  <div>
   <a href="#top" className="group inline-block text-3xl font-black uppercase tracking-tight text-white">{brand}<span className="text-[#e10600] transition group-hover:text-white">.</span></a>
   <p className="mt-4 max-w-xs text-sm leading-6">{tag}</p>
   <p className="mt-4 text-xs font-black uppercase tracking-[.25em] text-neutral-500">Wear the street loud — SS26</p>
   <Socials brand={brand} btn="grid h-11 w-11 place-items-center rounded-full border border-white/15 font-black text-neutral-300 transition duration-300 hover:-translate-y-1 hover:border-[#e10600] hover:bg-[#e10600] hover:text-white"/>
  </div>
  {COLUMNS.map(col=><Col key={col.h} col={col} bar={<span className="mr-2 inline-block h-2 w-2 bg-[#e10600]"/>}
    hCls="text-sm font-black uppercase tracking-[.2em] text-white"
    aCls="inline-block transition duration-300 hover:translate-x-1.5 hover:text-white"/>)}
 </div>
 <div aria-hidden="true" className="pointer-events-none select-none px-5 text-center text-[19vw] font-black uppercase leading-[.78] tracking-tight text-white/[.05] lg:text-[13rem]">{brand}</div>
 <div className="relative border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center text-sm sm:flex-row sm:text-left">
  <p>© {new Date().getFullYear()} {brand} — Designed in Cairo, worn everywhere.</p>
  <p className="font-semibold">Powered by <a href={LI} target="_blank" rel="noreferrer" className="font-black uppercase tracking-wider text-white underline decoration-[#e10600] decoration-2 underline-offset-4 transition hover:text-[#e10600]">MNX</a></p>
 </div></div>
</footer>)}
