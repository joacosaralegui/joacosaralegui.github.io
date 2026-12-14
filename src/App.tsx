// Generated from the Claude Design artifact by conv.py, then edited by hand.
import { Fragment, useRef, useState, type ElementType, type ReactNode, type CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import content from './content.json'

const css = (s: string): CSSProperties =>
  Object.fromEntries(s.split(';').filter(d => d.includes(':')).map(d => {
    const [k, ...v] = d.split(':')
    return [k.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v.join(':').trim()]
  }))

function Reveal({ as = 'div', children, ...rest }: { as?: ElementType; children?: ReactNode; [k: string]: any }) {
  const reduce = useReducedMotion()
  const M = (motion as any)[as as string]
  return (
    <M initial={reduce ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} {...rest}>
      {children}
    </M>
  )
}

const on = 'min-height: 36px; padding: 0 14px; border: 0; background: #0E0F12; color: #FAFAF7; font: 600 14px Schibsted Grotesk, sans-serif; cursor: pointer'
const off = 'min-height: 36px; padding: 0 14px; border: 0; background: transparent; color: #0E0F12; font: 600 14px Schibsted Grotesk, sans-serif; cursor: pointer'

const ease = [0.22, 1, 0.36, 1] as const

function Words({ text, start, reduce }: { text: string; start: number; reduce: boolean | null }) {
  return <>{text.split(/(\s+)/).map((w, i) => /^\s+$/.test(w) || !w ? w : (
    <motion.span key={i} className="inline-block" initial={reduce ? false : { opacity: 0, y: '0.4em' }}
      animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: start + i * 0.035 }}>{w}</motion.span>
  ))}</>
}

function Hero({ t }: { t: any }) {
  const reduce = useReducedMotion()
  const n = (s: string) => s.split(/\s+/).filter(Boolean).length * 0.07
  const d1 = 0.15, d2 = d1 + n(t.h1a), d3 = d2 + n(t.h1mark)
  const fade = (delay: number) => ({ initial: reduce ? false : { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease, delay } })
  return (
    <section id="top" className="mx-auto flex max-w-[1200px] flex-col-reverse items-center gap-12 px-8 py-16 md:flex-row md:gap-16 md:py-24">
      <div className="flex min-w-0 flex-1 flex-col gap-8">
        <motion.p {...fade(0)} className="m-0 text-xl font-semibold text-[#1F3BF5]">
          {t.role}
        </motion.p>
        <h1 className="m-0 text-[clamp(42px,4.9vw,70px)] font-extrabold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]">
          <Words text={t.h1a} start={d1} reduce={reduce} />
          <motion.mark initial={reduce ? false : { backgroundSize: '0% 76%' }} animate={{ backgroundSize: '100% 76%' }}
            transition={{ duration: 0.8, ease, delay: d3 }}><Words text={t.h1mark} start={d2} reduce={reduce} /></motion.mark>
          <Words text={t.h1b} start={d3} reduce={reduce} />
        </h1>
        <motion.div {...fade(d3 + 0.3)}>
          <a href="#work" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0E0F12] px-6 font-semibold !text-[#FAFAF7] !no-underline transition-transform hover:-translate-y-0.5">{t.ctaWork} <span aria-hidden>↓</span></a>
        </motion.div>
      </div>
      <motion.div className="relative flex aspect-[9/8] w-full max-w-[470px] shrink-0 justify-end overflow-hidden rounded-[18px] bg-[#050505] md:w-[42%]"
        initial={reduce ? false : { scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.1, ease }}>
        <img src="/img/retrato.jpg" alt="Joaquín Saralegui speaking on stage at LatamChequea 2024" fetchPriority="high"
          className="h-full w-auto max-w-none [mask-image:linear-gradient(to_right,transparent,black_30%)]" />
      </motion.div>
    </section>
  )
}

function Carousel({ title, prev, next, children }: { title: string; prev: string; next: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const go = (dir: number) => { const el = ref.current; if (el) el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 712), behavior: 'smooth' }) }
  const btn = "grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-[#0E0F12] bg-transparent text-lg text-[#0E0F12] cursor-pointer transition-colors hover:bg-[#0E0F12] hover:text-[#FAFAF7]"
  return (
    <div className="mt-16">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="m-0 text-2xl font-extrabold tracking-[-0.02em]">{title}</h3>
        <div className="flex gap-2">
          <button type="button" aria-label={prev} className={btn} onClick={() => go(-1)}>←</button>
          <button type="button" aria-label={next} className={btn} onClick={() => go(1)}>→</button>
        </div>
      </div>
      <div ref={ref} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{children}</div>
    </div>
  )
}

const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joacosaralegui/', d: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z' },
  { label: 'GitHub', href: 'https://github.com/joacosaralegui', d: 'M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3' },
]

function Social({ className = '', size = 18 }: { className?: string; size?: number }) {
  return <div className={`flex items-center gap-3 ${className}`}>
    {SOCIAL.map(s => <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} title={s.label} className="!text-[#3A3C42] transition-colors hover:!text-[#1F3BF5]">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg>
    </a>)}
  </div>
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'es'>('en')
  const [menu, setMenu] = useState(false)
  const t: any = lang === 'es' ? content.ES : content.EN
  const isEn = lang === 'en', isEs = lang === 'es'
  const enStyle = isEn ? on : off, esStyle = isEs ? on : off
  const setEn = () => setLang('en'), setEs = () => setLang('es')
  void isEn; void isEs
  return (
<div style={{background: "#FAFAF7", color: "#0E0F12", fontFamily: "'Schibsted Grotesk', system-ui, sans-serif", fontSize: "17px", lineHeight: "1.6", minHeight: "100vh"}}>

<header className="sticky top-0 z-20 border-b border-[#E2E1DB] bg-[rgba(250,250,247,0.94)] backdrop-blur-md">
<div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-3.5 md:px-8">
<a href="#top" onClick={() => setMenu(false)} className="text-[19px] font-extrabold tracking-[-0.02em] !text-[#0E0F12] !no-underline">Joaquín Saralegui</a>
<div className="flex items-center gap-4 md:gap-6">
<nav aria-label={t.navLabel} className="hidden items-center gap-6 text-[15px] font-medium md:flex">
{(t.nav || []).map((n: any, i: number) => <a key={i} href={n.href} className="!text-[#3A3C42]">{n.label}</a>)}
</nav>
<Social className="hidden md:flex" />
<div role="group" aria-label="Language" className="flex overflow-hidden rounded-full border-[1.5px] border-[#0E0F12]">
<button type="button" onClick={setEn} aria-pressed={isEn} style={css(enStyle)}>EN</button>
<button type="button" onClick={setEs} aria-pressed={isEs} style={css(esStyle)}>ES</button>
</div>
<button type="button" aria-label="Menu" aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)} className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border-0 bg-transparent md:hidden">
<span className="relative block h-3.5 w-5">
<span className={`absolute left-0 block h-0.5 w-5 bg-[#0E0F12] transition-all duration-300 ${menu ? 'top-1.5 rotate-45' : 'top-0'}`} />
<span className={`absolute left-0 top-1.5 block h-0.5 w-5 bg-[#0E0F12] transition-opacity duration-300 ${menu ? 'opacity-0' : ''}`} />
<span className={`absolute left-0 block h-0.5 w-5 bg-[#0E0F12] transition-all duration-300 ${menu ? 'top-1.5 -rotate-45' : 'top-3'}`} />
</span>
</button>
</div>
</div>
<AnimatePresence>
{menu && <motion.nav id="mobile-nav" aria-label={t.navLabel} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }} className="overflow-hidden border-t border-[#E2E1DB] md:hidden">
<div className="flex flex-col px-6 py-2">
{(t.nav || []).map((n: any, i: number) => <a key={i} href={n.href} onClick={() => setMenu(false)} className="border-b border-[#ECEAE3] py-4 text-2xl font-bold !text-[#0E0F12] !no-underline last:border-0">{n.label}</a>)}
<Social className="gap-5 py-5" size={24} />
</div>
</motion.nav>}
</AnimatePresence>
</header>

<Hero t={t} />

<Reveal as="section" id="mission" className="mx-auto grid max-w-[1200px] gap-14 px-8 pt-16 pb-10 md:grid-cols-2 md:gap-20 md:pt-24">
<div className="flex flex-col gap-5">
<h2 className="m-0 text-base font-bold text-[#1F3BF5]">{t.aboutLabel}</h2>
{t.lead.split(/(?<=\.)\s+/).map((x: string, i: number) => <p key={i} className="m-0 text-[19px] leading-[1.6] text-[#2A2C31]">{x}</p>)}
</div>
<div className="flex flex-col gap-5">
<h2 className="m-0 text-base font-bold text-[#1F3BF5]">{t.missionLabel}</h2>
{(t.mission || []).map((p: any, i: number) => <p key={i} className="m-0 text-[19px] leading-[1.6] text-[#2A2C31]">{p.text}</p>)}
</div>
</Reveal>

<Reveal as="section" id="work" style={{maxWidth: "1200px", margin: "80px auto 0", padding: "96px 32px 96px", background: "#EFEDE6", boxShadow: "0 0 0 100vmax #EFEDE6", clipPath: "inset(0 -100vmax)"}}>
<div style={{marginBottom: "8px"}}>
<h2 style={{margin: "0", fontWeight: "800", fontSize: "clamp(36px, 4.4vw, 56px)", letterSpacing: "-0.035em", lineHeight: "1"}}>{t.workTitle}</h2>
</div>
<div style={{paddingTop: "24px"}}>
<article id="p-asi" className="grid scroll-mt-[90px] gap-6 border-t border-[#E2E1DB] py-10 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] md:gap-x-10 lg:grid-cols-[minmax(0,280px)_minmax(0,1.15fr)_minmax(0,1fr)]">
<div className="flex min-w-0 flex-col gap-4"><a href="https://www.youtube.com/watch?v=_JH88-9WaqA" aria-label="Video: AI newsroom assistant demo" style={{position: "relative", display: "block", width: "100%", maxWidth: "none", minWidth: "0", alignSelf: "flex-start", aspectRatio: "16 / 10", borderRadius: "14px", overflow: "hidden", background: "#0E0F12"}}><img loading="lazy" src="/img/asistente-video.jpg" alt="" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}} /><span style={{position: "absolute", inset: "0", display: "grid", placeItems: "center"}}><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#0E0F12" fillOpacity="0.82" /><path d="M26 20l20 12-20 12z" fill="#FFFFFF" /></svg></span></a>{t.tl.asi.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.asi.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}</div>
<div style={{flex: "999 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "34px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>{t.cAsi.name}</h3></div>
<p style={{margin: "0", fontSize: "19px", lineHeight: "1.55"}}>{t.cAsi.one}</p>
{t.tl.asi.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.asi.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
</div>
<div className="flex min-w-0 flex-col gap-4 md:col-start-2 lg:col-start-auto">{t.tl.asi.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.asi.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}</div>
</article>
<article id="p-des" className="grid scroll-mt-[90px] gap-6 border-t border-[#E2E1DB] py-10 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] md:gap-x-10 lg:grid-cols-[minmax(0,280px)_minmax(0,1.15fr)_minmax(0,1fr)]">
<div className="flex min-w-0 flex-col gap-4"><img loading="lazy" src="/img/desgrabador-home.jpg" alt="Desgrabador home page" style={{width: "100%", maxWidth: "none", minWidth: "0", alignSelf: "flex-start", aspectRatio: "16 / 10", borderRadius: "14px", background: "#ECEAE3", objectFit: "cover", objectPosition: "center top", border: "1px solid #E2E1DB"}} />{t.tl.des.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.des.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}</div>
<div style={{flex: "999 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "34px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>Desgrabador</h3></div>
<p style={{margin: "0", fontSize: "19px", lineHeight: "1.55"}}>{t.cDes.one}</p>
{t.tl.des.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.des.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
</div>
<div className="flex min-w-0 flex-col gap-4 md:col-start-2 lg:col-start-auto">{t.tl.des.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.des.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}</div>
</article>
<article id="p-chq" className="grid scroll-mt-[90px] gap-6 border-t border-[#E2E1DB] py-10 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] md:gap-x-10 lg:grid-cols-[minmax(0,280px)_minmax(0,1.15fr)_minmax(0,1fr)]">
<div className="flex min-w-0 flex-col gap-4"><img loading="lazy" src="/img/chequeabot-dashboard.jpg" alt="Chequeabot dashboard with its apps: AI assistant, Desgrabador, El Chequeador and Etiquetador" style={{width: "100%", maxWidth: "none", minWidth: "0", alignSelf: "flex-start", aspectRatio: "16 / 10", borderRadius: "14px", background: "#ECEAE3", objectFit: "cover", objectPosition: "left top"}} />{t.tl.chq.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.chq.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}</div>
<div style={{flex: "999 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "34px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>Chequeabot</h3></div>
<p style={{margin: "0", fontSize: "19px", lineHeight: "1.55"}}>{t.cChq.one}</p>
{t.tl.chq.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.chq.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
</div>
<div className="flex min-w-0 flex-col gap-4 md:col-start-2 lg:col-start-auto">{t.tl.chq.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.chq.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}</div>
</article>
<article id="p-dat" className="grid scroll-mt-[90px] gap-6 border-t border-[#E2E1DB] py-10 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] md:gap-x-10 lg:grid-cols-[minmax(0,280px)_minmax(0,1.15fr)_minmax(0,1fr)]">
<div className="flex min-w-0 flex-col gap-4"><img loading="lazy" src="/img/datilia.jpg" alt="Datilia, prototype for the DATA360 Global Challenge" style={{width: "100%", maxWidth: "none", minWidth: "0", alignSelf: "flex-start", aspectRatio: "16 / 10", borderRadius: "14px", background: "#ECEAE3", objectFit: "cover", objectPosition: "center"}} />{t.tl.dat.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.dat.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}</div>
<div style={{flex: "999 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "28px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>Datilia</h3></div>
<p style={{margin: "0", fontSize: "18px", lineHeight: "1.45"}}>{t.cDat.one}</p>
{t.tl.dat.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.dat.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
</div>
<div className="flex min-w-0 flex-col gap-4 md:col-start-2 lg:col-start-auto">{t.tl.dat.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.dat.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}</div>
</article>
</div>
<Carousel title={t.moreWork} prev={t.prev} next={t.next}>
<article id="p-ia" style={{scrollMarginTop: "90px", flex: "0 0 min(340px, 85%)", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "16px", alignSelf: "flex-start", padding: "20px", background: "#FFFFFF", border: "1px solid #E2E1DB", borderRadius: "16px", boxSizing: "border-box"}}>
<div style={{minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>{t.cIa.name}</h3></div>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.45"}}>{t.cIa.one}</p>
<details className="group border-t border-[#ECEAE3] pt-3"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#55575E] [&::-webkit-details-marker]:hidden">{t.moreInfo}<span className="text-lg leading-none transition-transform group-open:rotate-45">+</span></summary><div className="flex flex-col gap-3 pt-3">
{t.tl.ia.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.ia.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
{t.tl.ia.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.ia.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}
{t.tl.ia.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.ia.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}
</div></details>
</div>
</article>
<article id="p-nun" style={{scrollMarginTop: "90px", flex: "0 0 min(340px, 85%)", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "16px", alignSelf: "flex-start", padding: "20px", background: "#FFFFFF", border: "1px solid #E2E1DB", borderRadius: "16px", boxSizing: "border-box"}}>
<div style={{minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>Nunchi</h3></div>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.55"}}>{t.cNun.one}</p>
<details className="group border-t border-[#ECEAE3] pt-3"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#55575E] [&::-webkit-details-marker]:hidden">{t.moreInfo}<span className="text-lg leading-none transition-transform group-open:rotate-45">+</span></summary><div className="flex flex-col gap-3 pt-3">
{t.tl.nun.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.nun.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
{t.tl.nun.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.nun.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}
{t.tl.nun.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.nun.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}
</div></details>
</div>
</article>
<article id="p-rv" style={{scrollMarginTop: "90px", flex: "0 0 min(340px, 85%)", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "16px", alignSelf: "flex-start", padding: "20px", background: "#FFFFFF", border: "1px solid #E2E1DB", borderRadius: "16px", boxSizing: "border-box"}}>
<div style={{minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>Puente <span style={{display: "inline-block", verticalAlign: "middle", marginLeft: "8px", padding: "4px 10px", borderRadius: "999px", border: "1px dashed #6B5A00", background: "#FFF6C2", color: "#6B5A00", fontSize: "13px", fontWeight: "700", letterSpacing: "0", lineHeight: "1.3"}}>{t.wip}</span></h3></div>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.55"}}>{t.cRv.one}</p>
<details className="group border-t border-[#ECEAE3] pt-3"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#55575E] [&::-webkit-details-marker]:hidden">{t.moreInfo}<span className="text-lg leading-none transition-transform group-open:rotate-45">+</span></summary><div className="flex flex-col gap-3 pt-3">
{t.tl.rv.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.rv.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
{t.tl.rv.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.rv.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}
{t.tl.rv.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.rv.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}
</div></details>
</div>
</article>
<article id="p-bot" style={{scrollMarginTop: "90px", flex: "0 0 min(340px, 85%)", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "16px", alignSelf: "flex-start", padding: "20px", background: "#FFFFFF", border: "1px solid #E2E1DB", borderRadius: "16px", boxSizing: "border-box"}}>
<div style={{minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>Botletín Oficial</h3></div>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.45"}}>{t.cBot.one}</p>
<details className="group border-t border-[#ECEAE3] pt-3"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#55575E] [&::-webkit-details-marker]:hidden">{t.moreInfo}<span className="text-lg leading-none transition-transform group-open:rotate-45">+</span></summary><div className="flex flex-col gap-3 pt-3">
{t.tl.bot.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.bot.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
{t.tl.bot.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.bot.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}
{t.tl.bot.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.bot.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}
</div></details>
</div>
</article>
<article id="p-mon" style={{scrollMarginTop: "90px", flex: "0 0 min(340px, 85%)", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "16px", alignSelf: "flex-start", padding: "20px", background: "#FFFFFF", border: "1px solid #E2E1DB", borderRadius: "16px", boxSizing: "border-box"}}>
<div style={{minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>Monitoreo</h3></div>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.45"}}>{t.cMon.one}</p>
<details className="group border-t border-[#ECEAE3] pt-3"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#55575E] [&::-webkit-details-marker]:hidden">{t.moreInfo}<span className="text-lg leading-none transition-transform group-open:rotate-45">+</span></summary><div className="flex flex-col gap-3 pt-3">
{t.tl.mon.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.mon.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
{t.tl.mon.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.mon.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}
{t.tl.mon.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.mon.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}
</div></details>
</div>
</article>
<article id="p-pan" style={{scrollMarginTop: "90px", flex: "0 0 min(340px, 85%)", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "16px", alignSelf: "flex-start", padding: "20px", background: "#FFFFFF", border: "1px solid #E2E1DB", borderRadius: "16px", boxSizing: "border-box"}}>
<div style={{minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>{t.cPan.name}</h3></div>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.45"}}>{t.cPan.one}</p>
<details className="group border-t border-[#ECEAE3] pt-3"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#55575E] [&::-webkit-details-marker]:hidden">{t.moreInfo}<span className="text-lg leading-none transition-transform group-open:rotate-45">+</span></summary><div className="flex flex-col gap-3 pt-3">
{t.tl.pan.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.pan.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
{t.tl.pan.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.pan.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}
{t.tl.pan.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.pan.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}
</div></details>
</div>
</article>
<article id="p-lab" style={{scrollMarginTop: "90px", flex: "0 0 min(340px, 85%)", scrollSnapAlign: "start", display: "flex", flexDirection: "column", gap: "16px", alignSelf: "flex-start", padding: "20px", background: "#FFFFFF", border: "1px solid #E2E1DB", borderRadius: "16px", boxSizing: "border-box"}}>
<div style={{minWidth: "0", display: "flex", flexDirection: "column", gap: "14px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0", fontWeight: "800", fontSize: "22px", letterSpacing: "-0.025em", lineHeight: "1.1"}}>{t.cLab.name}</h3></div>
<p style={{margin: "0", fontSize: "16px", lineHeight: "1.45"}}>{t.cLab.one}</p>
<details className="group border-t border-[#ECEAE3] pt-3"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#55575E] [&::-webkit-details-marker]:hidden">{t.moreInfo}<span className="text-lg leading-none transition-transform group-open:rotate-45">+</span></summary><div className="flex flex-col gap-3 pt-3">
{t.tl.lab.hasLn && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.lab.ln || []).map((l: any, i: number) => <Fragment key={i}><a href={l.url} style={{display: "inline-flex", alignItems: "center", minHeight: "38px", padding: "0 16px", borderRadius: "999px", background: "#0E0F12", color: "#FAFAF7", fontSize: "14px", fontWeight: "600", textDecoration: "none"}}>{l.t}<span style={{marginLeft: "6px"}}>↗</span></a></Fragment>)}</div></>}
{t.tl.lab.hasAw && <><div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>{(t.tl.lab.aw || []).map((a: any, i: number) => <Fragment key={i}><a href={a.url} style={{display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "34px", padding: "4px 14px", borderRadius: "999px", background: "#FFE14D", color: "#0E0F12", fontSize: "14px", fontWeight: "600", lineHeight: "1.3"}}><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true" style={{flex: "0 0 auto"}}><path d="M2.5 8.5l5 4.2L12 5l4.5 7.7 5-4.2-2 10.5h-15z" fill="#0E0F12" /><rect x="4.5" y="20" width="15" height="2" rx="1" fill="#0E0F12" /></svg><span style={{fontSize: "12px", fontWeight: "700", color: "#6B5A00"}}>{a.y}</span>{a.t}</a></Fragment>)}</div></>}
{t.tl.lab.hasMx && <><ul style={{margin: "4px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column"}}>{(t.tl.lab.mx || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "2px 10px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{flex: "0 0 88px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{flex: "1 1 240px", minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul></>}
</div></details>
</div>
</article>
</Carousel>
<div style={{marginTop: "64px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "48px 48px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "14px", minWidth: "0"}}>
<span style={{fontSize: "13px", fontWeight: "700", color: "#55575E"}}>{t.resTitle}</span>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "6px"}}>{([t.hl.guide, t.hl.paper]).map((aw: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexDirection: "column", gap: "2px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{i ? "Paper" : aw.k.split(" · ")[0]}</span><a href={aw.url} style={{minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{aw.t}</a></li></Fragment>)}</ul>
<img loading="lazy" src="/img/taller-latamchequea.jpg" alt="Joaquín Saralegui leading an innovation workshop at LatamChequea" className="mt-4 block aspect-[4/3] w-full rounded-2xl object-cover object-[40%_40%]" />
</div>
<div style={{display: "flex", flexDirection: "column", gap: "14px", minWidth: "0"}}>
<span style={{fontSize: "13px", fontWeight: "700", color: "#55575E"}}>{t.alsoLabel}</span>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "6px"}}>{(t.tl.y25 || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexDirection: "column", gap: "2px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}{(t.tl.y24 || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexDirection: "column", gap: "2px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}{(t.tl.y23 || []).map((m: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexDirection: "column", gap: "2px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{m.k}</span><a href={m.url} style={{minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{m.t}</a></li></Fragment>)}</ul>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "14px", minWidth: "0"}}>
<span style={{fontSize: "13px", fontWeight: "700", color: "#55575E"}}>{t.recTitle}</span>
<ul style={{margin: "0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "6px"}}>{(t.awards || []).map((aw: any, i: number) => <Fragment key={i}><li style={{display: "flex", flexDirection: "column", gap: "2px", padding: "8px 0", borderTop: "1px solid #ECEAE3"}}><span style={{fontSize: "12px", fontWeight: "700", letterSpacing: "0.06em", textTransform: "uppercase", color: "#8A8C92"}}>{aw.y}</span><a href={aw.url} style={{minWidth: "0", fontSize: "16px", lineHeight: "1.4", fontWeight: "500", color: "#2A2C31", textDecoration: "underline", textDecorationColor: "#C9C8C1", textUnderlineOffset: "3px"}}>{aw.t}</a></li></Fragment>)}</ul>
</div>
</div>
<Carousel title={t.wrTitle} prev={t.prev} next={t.next}>{(t.writing || []).map((wr: any, i: number) => <a key={i} href={wr.url} className="flex min-h-[170px] shrink-0 basis-[min(300px,80%)] snap-start flex-col justify-between gap-4 rounded-2xl border border-[#E2E1DB] bg-white p-5 !text-[#0E0F12] !no-underline transition-transform hover:-translate-y-1"><span className="text-[17px] font-bold leading-snug">{wr.t}</span><span className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.06em] text-[#8A8C92]">{wr.m}<span aria-hidden className="text-base text-[#0E0F12]">↗</span></span></a>)}</Carousel>
</Reveal>


<Reveal as="section" id="cv" style={{maxWidth: "1200px", margin: "0 auto", padding: "120px 32px 0"}}>
<div style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", marginBottom: "24px"}}>
<h2 style={{margin: "0", fontWeight: "800", fontSize: "clamp(34px, 4vw, 52px)", letterSpacing: "-0.03em", lineHeight: "1.05"}}>CV</h2>
<span style={{color: "#55575E", fontSize: "15px"}}>{t.cvSub}</span>
</div>
{(t.roles || []).map((r: any, i: number) => <Fragment key={i}>
<div style={{display: "flex", flexWrap: "wrap", gap: "8px 48px", padding: "28px 0", borderTop: "1px solid #E2E1DB"}}>
<div style={{flex: "1 1 280px", display: "flex", flexDirection: "column", gap: "2px"}}><span style={{fontWeight: "700", fontSize: "19px", lineHeight: "1.3"}}>{r.title}</span><span style={{fontSize: "15px", color: "#55575E"}}>{r.org}</span><span style={{fontSize: "14px", fontWeight: "600", color: "#1F3BF5"}}>{r.when}</span></div>
<ul style={{flex: "999 1 560px", minWidth: "0", margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", lineHeight: "1.5", color: "#2A2C31"}}>
{(r.bullets || []).map((b: any, i: number) => <Fragment key={i}><li>{b.text}</li></Fragment>)}
</ul>
</div>
</Fragment>)}
<div style={{display: "flex", flexWrap: "wrap", gap: "8px 48px", padding: "28px 0", borderTop: "1px solid #E2E1DB"}}>
<span style={{flex: "1 1 280px", fontWeight: "700", fontSize: "19px"}}>{t.eduTitle}</span>
<ul style={{flex: "999 1 560px", minWidth: "0", margin: "0", paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", lineHeight: "1.5", color: "#2A2C31"}}>
{(t.edu || []).map((e: any, i: number) => <Fragment key={i}><li>{e.text}</li></Fragment>)}
</ul>
</div>
</Reveal>

<footer id="contact" style={{marginTop: "120px", background: "#1F3BF5", color: "#FFFFFF"}}>
<div style={{maxWidth: "1200px", margin: "0 auto", padding: "96px 32px 56px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "40px"}}>
<div style={{flex: "999 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px"}}>
<h2 style={{margin: "0", fontWeight: "800", fontSize: "clamp(34px, 4.4vw, 58px)", letterSpacing: "-0.03em", lineHeight: "1.04", textWrap: "balance"}}>{t.ctTitle}</h2>
<a href="mailto:joacosaralegui@gmail.com" style={{color: "#FFFFFF", fontSize: "22px", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "5px"}}>joacosaralegui@gmail.com</a>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", fontWeight: "600"}}>
<a href="https://www.linkedin.com/in/joacosaralegui/" target="_blank" rel="noopener" style={{color: "#FFFFFF"}}>LinkedIn ↗</a>
<a href="https://github.com/joacosaralegui" target="_blank" rel="noopener" style={{color: "#FFFFFF"}}>GitHub ↗</a>
<span style={{color: "#D6DCFF", fontWeight: "400"}}>{t.ctPlace}</span>
</div>
</div>
</footer>
</div>
  )
}
