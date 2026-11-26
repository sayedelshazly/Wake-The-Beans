import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const MOBILE = typeof window !== 'undefined' && window.innerWidth < 640

export function Bean({ className = '', style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 200 240" role="img" aria-label="Coffee bean">
      <defs>
        <radialGradient id="beanGrad" cx="35%" cy="28%" r="85%">
          <stop offset="0%" stopColor="#A9744F" />
          <stop offset="45%" stopColor="#7A4A2E" />
          <stop offset="100%" stopColor="#4A2A18" />
        </radialGradient>
        <linearGradient id="beanShine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity=".55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="120" rx="82" ry="108" fill="url(#beanGrad)" />
      <ellipse cx="72" cy="72" rx="34" ry="52" fill="url(#beanShine)" opacity=".5" />
      <path d="M100 18 C78 70 122 120 100 172 C92 192 96 210 100 224" fill="none" stroke="#2E1A0E" strokeWidth="11" strokeLinecap="round" />
      <path d="M100 18 C78 70 122 120 100 172 C92 192 96 210 100 224" fill="none" stroke="#C4965A" strokeWidth="3" strokeLinecap="round" opacity=".55" />
    </svg>
  )
}

function SpiralArt() {
  // Milk & coffee spiral — concentric swirl paths drawn in on scroll
  const paths = []
  for (let i = 0; i < 7; i++) {
    const r = 26 + i * 26
    paths.push(
      <path key={i} className="spiral-path" d={`M ${210 - r} 210 a ${r} ${r} 0 1 1 ${r} ${r} a ${r * 0.72} ${r * 0.72} 0 1 0 ${r * 0.72} -${r * 0.72}`}
        fill="none" stroke={i % 2 ? '#EEDFC6' : '#C4965A'} strokeWidth={i % 2 ? 9 : 5} strokeLinecap="round" opacity={0.95 - i * 0.09} />
    )
  }
  return (
    <svg className="spiral-svg" viewBox="0 0 420 420" role="img" aria-label="Milk and coffee spiral">
      <circle cx="210" cy="210" r="196" fill="#35271F" />
      <circle cx="210" cy="210" r="196" fill="none" stroke="#C4965A" strokeWidth="3" opacity=".6" />
      <circle cx="210" cy="210" r="168" fill="#4A2A18" />
      <g className="spiral-rotor">{paths}</g>
      <circle cx="210" cy="210" r="14" fill="#EEDFC6" />
    </svg>
  )
}

const MENU = [
  { name: 'Wake-Up Espresso', notes: 'Single-origin Ethiopia · dark cherry, cocoa nib, thick crema', price: '$4.50', tag: 'Signature' },
  { name: 'Bloom Pour-Over', notes: 'V60 · washed Colombia · jasmine, panela, bright citrus finish', price: '$6.00', tag: 'Slow bar' },
  { name: 'Caramel Cortado', notes: 'Double ristretto · house caramel, steamed milk, sea-salt fleck', price: '$5.50' },
  { name: 'Roastmaster Flat White', notes: 'Our medium-dark blend · hazelnut, brown sugar, velvet texture', price: '$5.75' },
  { name: 'Spiced Mocha Ember', notes: 'Espresso · 70% chocolate, cinnamon, a whisper of chilli heat', price: '$6.50' },
  { name: 'Honey Lavender Latte', notes: 'Espresso · wildflower honey, lavender-steeped milk, soft florals', price: '$6.25' },
  { name: 'Cold Brew Spiral', notes: '18-hour steep · orange peel, molasses, poured over one clear cube', price: '$5.95', tag: 'Iced' },
  { name: 'Beans To Go — 250g', notes: 'Roasted this week · whole bean or ground, origin card in every bag', price: '$16.00', tag: 'Retail' },
]

const CARDS = [
  { num: '01 / ORIGIN', title: 'Origin', body: 'We buy from four farms we have actually walked — high-altitude lots, picked ripe, paid for fairly and traced to the plot.', rows: [['Ethiopia — Yirgacheffe', '1,950m'], ['Colombia — Huila', '1,730m'], ['Brazil — Cerrado', '1,100m']] },
  { num: '02 / ROAST', title: 'Roast', body: 'Small 12kg batches, roasted in-house every Tuesday and Friday. Never more than ten days from roast to cup.', rows: [['Light — Filter', '196°C'], ['Medium — Blend', '205°C'], ['Dark — Espresso', '214°C']] },
  { num: '03 / FLAVOR', title: 'Flavor', body: 'No syrups doing the heavy lifting. The notes below are in the bean — we just refuse to roast them out of it.', rows: [['First sip', 'Cocoa'], ['Mid palate', 'Caramel'], ['Finish', 'Citrus']] },
]

const STEPS = [
  { n: '01', t: 'Sourcing', d: 'Four partner farms, harvest calendars on the wall, and a price we publish. If we cannot trace it, we do not pour it.' },
  { n: '02', t: 'Roasting', d: '12kg batches, cupped before they ever reach the bar. Every roast is logged — curve, crack, and verdict.' },
  { n: '03', t: 'Blooming', d: 'Fresh grounds meet hot water and breathe for 45 seconds. The coffee exhales, and the aromatics open up.' },
  { n: '04', t: 'Pouring', d: 'Slow spirals, weighed to the gram, timed to the second. The pour is the last roast decision we make.' },
]

const QUOTES = [
  { text: '“The pour-over here ruined every other coffee shop for me. You can literally taste the bloom.”', by: 'Maya R. — Regular since 2021' },
  { text: '“I came for a flat white and stayed for a two-hour tasting. The roasters love questions.”', by: 'Daniel K. — First-time guest' },
  { text: '“Their espresso has this caramel finish that lingers like the end of a good song.”', by: 'Sofia L. — Food writer, The Morning Paper' },
]

const SCENES = [
  { id: 'home', label: '01' }, { id: 'burst', label: '02' }, { id: 'bloom', label: '03' },
  { id: 'pillars', label: '04' }, { id: 'menu', label: '05' }, { id: 'visit', label: '06' },
]

export default function App() {
  const rootRef = useRef(null)
  const lenisRef = useRef(null)
  const [activeScene, setActiveScene] = useState('home')
  const [chatOpen, setChatOpen] = useState(false)
  const [booked, setBooked] = useState(null)
  const [subscribed, setSubscribed] = useState(false)

  const particles = useMemo(() => {
    const count = REDUCED ? 0 : MOBILE ? 36 : 90
    return Array.from({ length: count }, (_, i) => {
      const t = i / Math.max(count, 1)
      const angle = t * Math.PI * 5.2
      const radius = 18 + t * (MOBILE ? 128 : 225)
      return {
        id: i,
        size: 4 + ((i * 7) % 9),
        color: ['#35271F', '#8A5A44', '#C4965A', '#7A4A2E'][i % 4],
        burstX: Math.cos(i * 2.399) * (90 + (i % 5) * 34) * (MOBILE ? 0.6 : 1),
        burstY: Math.sin(i * 2.399) * (90 + (i % 5) * 34) * (MOBILE ? 0.6 : 1),
        spiralX: Math.cos(angle) * radius,
        spiralY: Math.sin(angle) * radius,
      }
    })
  }, [])

  const scrollTo = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 1.4 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (REDUCED) return
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      // Hero: words from below + float
      gsap.from('.hero .word', { y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', delay: 0.15 })
      gsap.from('.hero-sub,.hero-cta,.hero-meta', { y: 24, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.55 })
      gsap.to('.hero-bean', { y: -10, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('.bean-shadow', { scaleX: 0.82, opacity: 0.6, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      // Scene 2: pinned burst -> spiral (one timeline, scrub 0.6)
      const burstTl = gsap.timeline({
        scrollTrigger: { trigger: '.burst-scene', start: 'top top', end: '+=160%', pin: true, scrub: 0.6 },
      })
      burstTl
        .fromTo('.burst-bean', { scale: 1, opacity: 1, rotate: 0 }, { scale: 1.3, opacity: 0, rotate: 24, duration: 1, ease: 'power3.inOut' })
        .fromTo('.particle', { x: 0, y: 0, opacity: 1, scale: 0.4 },
          { x: (i, t) => particles[Number(t.dataset.i)]?.burstX || 0, y: (i, t) => particles[Number(t.dataset.i)]?.burstY || 0, scale: 1, duration: 1, ease: 'power3.inOut', stagger: 0.004 }, '<0.15')
        .to('.particle', { x: (i, t) => particles[Number(t.dataset.i)]?.spiralX || 0, y: (i, t) => particles[Number(t.dataset.i)]?.spiralY || 0, duration: 1.2, ease: 'power3.inOut', stagger: 0.004 }, '+=0.1')
        .from('.burst-title .word', { y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' }, '<0.35')
        .from('.burst-copy', { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out' }, '<0.2')

      // Scene 3: bloom spiral draws + rotates
      const bloomTl = gsap.timeline({ scrollTrigger: { trigger: '.bloom', start: 'top 65%', end: 'bottom bottom', scrub: 0.6 } })
      bloomTl
        .from('.bloom .word', { y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' })
        .fromTo('.spiral-rotor', { rotate: -120, scale: 0.82, transformOrigin: '50% 50%', opacity: 0.35 }, { rotate: 0, scale: 1, opacity: 1, duration: 1.4, ease: 'power3.inOut' }, '<')
        .from('.bloom-stats div', { y: 28, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out' }, '<0.4')
      gsap.to('.spiral-rotor', { rotate: 360, duration: 60, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })

      // Cards: rotation -8 -> 6, back.out
      gsap.from('.card', {
        y: 80, rotate: -8, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.cards', start: 'top 78%' },
      })
      gsap.to('.card', { rotate: (i) => [-2, 1.5, 3][i] || 0, duration: 0.4 })

      // Generic reveals
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, { y: 44, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } })
      })
      gsap.from('.menu-item', { y: 28, opacity: 0, stagger: 0.07, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.menu-grid', start: 'top 82%' } })
      gsap.from('.step', { y: 48, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 84%' } })
      gsap.from('.quote', { y: 40, rotate: -3, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.quotes', start: 'top 84%' } })

      // Glass reserve card: opacity + scale .96 -> 1
      gsap.from('.glass-card', { opacity: 0, scale: 0.96, y: 24, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.glass-card', start: 'top 84%' } })

      // Active scene tracking for side numbering
      SCENES.forEach(({ id }) => {
        ScrollTrigger.create({
          trigger: `#${id}`, start: 'top center', end: 'bottom center',
          onToggle: (self) => { if (self.isActive) setActiveScene(id) },
        })
      })
    }, rootRef)

    return () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); lenisRef.current = null }
  }, [particles])

  const onReserve = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setBooked({ name: data.get('name') || 'friend', guests: data.get('guests'), date: data.get('date'), slot: data.get('slot') })
  }

  return (
    <div ref={rootRef}>
      <header className="nav">
        <a className="logo" href="#home" onClick={(e) => scrollTo(e, 'home')}><Bean /> Wake The Beans</a>
        <nav className="nav-links">
          <a href="#menu" onClick={(e) => scrollTo(e, 'menu')}>Menu</a>
          <a href="#story" onClick={(e) => scrollTo(e, 'story')}>Story</a>
          <a href="#craft" onClick={(e) => scrollTo(e, 'craft')}>Craft</a>
          <a href="#visit" onClick={(e) => scrollTo(e, 'visit')}>Visit</a>
        </nav>
        <a className="btn btn-small" href="#visit" onClick={(e) => scrollTo(e, 'visit')}>Reserve a Tasting <span className="arrow">→</span></a>
      </header>

      <nav className="scene-index" aria-label="Scenes">
        {SCENES.map((s) => (
          <a key={s.id} href={`#${s.id}`} className={activeScene === s.id ? 'active' : ''} onClick={(e) => scrollTo(e, s.id)}>{s.label}</a>
        ))}
      </nav>

      {chatOpen && (
        <div className="chat-pop"><strong>Hey, coffee friend ☕</strong>
          Ask us anything — today&apos;s roast is a Yirgacheffe, and the slow bar is open till close. Walk-ins welcome, tastings by reservation.
        </div>
      )}
      <button className="chat-fab" aria-label="Chat with us" onClick={() => setChatOpen((v) => !v)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
      </button>

      {/* 01 — HERO */}
      <section className="scene hero" id="home">
        <p className="kicker">Small-batch roasters — est. 2016</p>
        <h1 className="display hero-title">
          <span className="hero-row"><span className="word">Wake</span><span className="word">The</span></span>
          <span className="hero-row"><Bean className="hero-bean" /><span className="word accent">Beans</span></span>
        </h1>
        <div className="bean-shadow" />
        <p className="hero-sub">Beans are asleep until water wakes them. We roast in small batches, bloom every brew, and pour like it matters — because it does.</p>
        <div className="hero-cta">
          <a className="btn" href="#menu" onClick={(e) => scrollTo(e, 'menu')}>Explore the Menu <span className="arrow">→</span></a>
          <a className="btn btn-caramel" href="#visit" onClick={(e) => scrollTo(e, 'visit')}>Book a Tasting <span className="arrow">→</span></a>
        </div>
        <div className="hero-meta">
          <div><strong>12kg</strong>Batch size</div>
          <div><strong>4</strong>Partner farms</div>
          <div><strong>45s</strong>Every bloom</div>
        </div>
        <p className="scroll-hint">Scroll — the bean wakes up ↓</p>
      </section>

      {/* 02 — BURST → SPIRAL */}
      <section className="scene burst-scene" id="burst">
        <div className="burst-stage" aria-hidden="true">
          <Bean className="burst-bean" />
          {particles.map((p) => (
            <span key={p.id} className="particle" data-i={p.id} style={{ width: p.size, height: p.size, background: p.color }} />
          ))}
        </div>
        <h2 className="display burst-title"><span className="word">Every</span> <span className="word">Bean</span> <span className="word accent">Bursts</span></h2>
        <p className="burst-copy">One bean holds hundreds of aromatics. Heat cracks it open — first crack, in roaster language — and everything it was hiding becomes a spiral of flavour.</p>
      </section>

      {/* 03 — LET IT BLOOM */}
      <section className="scene bloom" id="bloom">
        <div className="bloom-grid">
          <div>
            <p className="kicker">Scene 03 — The Bloom</p>
            <h2 className="display bloom-title"><span className="word">Let</span> <span className="word">It</span> <span className="word accent">Bloom</span></h2>
            <p className="lead" style={{ marginTop: 24 }}>Pour a little hot water over fresh grounds and wait. The bed swells, bubbles, and exhales — CO₂ escaping, aromatics opening. Forty-five seconds of patience that changes everything in the cup.</p>
            <div className="bloom-stats">
              <div><strong>93°C</strong><span>Water temp</span></div>
              <div><strong>45s</strong><span>Bloom time</span></div>
              <div><strong>1:16</strong><span>Brew ratio</span></div>
            </div>
          </div>
          <div className="spiral-wrap"><SpiralArt /></div>
        </div>
      </section>

      {/* 04 — CARDS */}
      <section className="scene cards-scene" id="pillars">
        <div className="section-head reveal">
          <p className="kicker">What we stand on</p>
          <h2>Origin · Roast · <span className="accent">Flavor</span></h2>
        </div>
        <div className="cards">
          {CARDS.map((c) => (
            <article className="card" key={c.title}>
              <span className="num">{c.num}</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <ul>{c.rows.map(([a, b]) => <li key={a}><span>{a}</span><span>{b}</span></li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      {/* MENU */}
      <section className="scene menu-scene" id="menu">
        <div className="section-head reveal">
          <p className="kicker">The Menu</p>
          <h2>Signature <span className="accent">Drinks</span> &amp; Beans</h2>
          <p className="lead" style={{ marginTop: 16 }}>Roasted this week, brewed to order. Oat, almond or whole milk — never an extra charge for the milk you actually like.</p>
        </div>
        <div className="menu-grid">
          {MENU.map((m, i) => (
            <div className="menu-item" key={m.name}>
              <span className="idx">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{m.name}{m.tag && <span className="tag">{m.tag}</span>}</h3><p>{m.notes}</p></div>
              <span className="price">{m.price}</span>
            </div>
          ))}
        </div>
        <p className="menu-note">Prices include tax. Beans rotate with the harvest — ask the bar what cracked this week.</p>
      </section>

      {/* STORY */}
      <section className="scene" id="story" style={{ minHeight: 'auto' }}>
        <div className="story-grid">
          <div className="reveal">
            <p className="kicker">Our Story</p>
            <h2>Started With One <span className="accent">Burnt</span> Batch</h2>
            <p>In 2016 we scorched our first roast so badly the whole street smelled of toast for a day. We cupped it anyway, wrote down everything it taught us, and roasted again the next morning.</p>
            <p>Ten years on, the notebook is thicker but the rule is the same: taste everything, write it down, never serve a cup we would not queue for ourselves. Four farms, one small roaster, and a bar built for lingering.</p>
            <div className="story-years">
              <div><strong>2016</strong><span>First roast</span></div>
              <div><strong>4</strong><span>Partner farms</span></div>
              <div><strong>120k+</strong><span>Cups poured</span></div>
            </div>
          </div>
          <div className="story-card reveal">
            <blockquote>“Coffee is a fruit that travelled half the world to meet hot water. Our whole job is to not get in its way.”</blockquote>
            <cite>— Lena, Head Roaster &amp; Founder</cite>
          </div>
        </div>
      </section>

      {/* CRAFT */}
      <section className="scene craft" id="craft">
        <div className="section-head reveal">
          <p className="kicker">The Craft</p>
          <h2>From Cherry To <span className="accent">Cup</span></h2>
          <p className="lead" style={{ marginTop: 16 }}>Four steps, no shortcuts. The same ritual behind every drink on the menu.</p>
        </div>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.n}><span className="step-num">{s.n}</span><h3>{s.t}</h3><p>{s.d}</p></div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="scene testimonials" id="reviews">
        <div className="section-head reveal">
          <p className="kicker">Word of Mouth</p>
          <h2>Loved, <span className="accent">Loudly</span></h2>
        </div>
        <div className="quotes">
          {QUOTES.map((q) => (
            <article className="quote" key={q.by}><div className="stars">★★★★★</div><p>{q.text}</p><footer>{q.by}</footer></article>
          ))}
        </div>
      </section>

      {/* VISIT + RESERVE */}
      <section className="scene visit" id="visit">
        <div className="visit-grid">
          <div className="reveal">
            <p className="kicker">Visit Us</p>
            <h2>Come Say <span className="accent">Hello</span></h2>
            <p className="lead" style={{ marginTop: 16 }}>The roastery café — smell the roast from the corner, stay for the slow bar. Tastings run every Saturday, four seats at a time.</p>
            <div className="visit-info">
              <div><h4>Find Us</h4><p>14 Roastery Lane, Old Mill District<br />Portland, OR 97209</p></div>
              <div><h4>Opening Hours</h4><p>Mon – Fri · 7:00 — 18:00<br />Sat · 8:00 — 18:00 · Tasting at 10:00<br />Sun · 8:00 — 15:00</p></div>
              <div><h4>Contact</h4><p>hello@wakethebeans.coffee<br />+1 (503) 555-0147</p></div>
            </div>
          </div>
          <div className="glass-card">
            <h3>Reserve a Tasting</h3>
            <p>45 minutes at the slow bar: three origins, one bloom demo, and a bag of beans to take home.</p>
            {booked ? (
              <div className="form-success" role="status">
                <strong>You&apos;re booked in, {booked.name} ✓</strong>
                {booked.guests} guest(s) · {booked.date || 'Saturday'} · {booked.slot}. A confirmation is on its way — arrive hungry for aroma.
                <div style={{ marginTop: 16 }}><button className="btn btn-caramel btn-small" onClick={() => setBooked(null)}>Make another reservation</button></div>
              </div>
            ) : (
              <form onSubmit={onReserve}>
                <div className="field"><label htmlFor="r-name">Your name</label><input id="r-name" name="name" required placeholder="e.g. Alex Morgan" /></div>
                <div className="form-row">
                  <div className="field"><label htmlFor="r-guests">Guests</label>
                    <select id="r-guests" name="guests" defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option></select></div>
                  <div className="field"><label htmlFor="r-slot">Time slot</label>
                    <select id="r-slot" name="slot" defaultValue="10:00 Tasting"><option>10:00 Tasting</option><option>12:30 Tasting</option><option>15:00 Tasting</option></select></div>
                </div>
                <div className="field"><label htmlFor="r-date">Date</label><input id="r-date" name="date" type="date" required /></div>
                <div className="field"><label htmlFor="r-notes">Notes (optional)</label><textarea id="r-notes" name="notes" rows="2" placeholder="Decaf drinker, nut allergy, celebrating something…" /></div>
                <button className="btn btn-caramel" type="submit" style={{ width: '100%', justifyContent: 'center' }}>Reserve My Seat <span className="arrow">→</span></button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">Wake The Beans</div>
            <p>Small-batch coffee roasters. Wake the beans, let it bloom, pour it like it matters.</p>
            <div className="socials">
              <a href="#home" onClick={(e) => scrollTo(e, 'home')} aria-label="Instagram">IG</a>
              <a href="#home" onClick={(e) => scrollTo(e, 'home')} aria-label="X">X</a>
              <a href="#home" onClick={(e) => scrollTo(e, 'home')} aria-label="TikTok">TT</a>
              <a href="#home" onClick={(e) => scrollTo(e, 'home')} aria-label="YouTube">YT</a>
            </div>
          </div>
          <div><h4>Explore</h4><ul>
            <li><a href="#menu" onClick={(e) => scrollTo(e, 'menu')}>Menu</a></li>
            <li><a href="#story" onClick={(e) => scrollTo(e, 'story')}>Our Story</a></li>
            <li><a href="#craft" onClick={(e) => scrollTo(e, 'craft')}>The Craft</a></li>
            <li><a href="#reviews" onClick={(e) => scrollTo(e, 'reviews')}>Reviews</a></li>
          </ul></div>
          <div><h4>Visit</h4><ul>
            <li><a href="#visit" onClick={(e) => scrollTo(e, 'visit')}>Reserve a Tasting</a></li>
            <li><a href="#visit" onClick={(e) => scrollTo(e, 'visit')}>Opening Hours</a></li>
            <li><a href="#visit" onClick={(e) => scrollTo(e, 'visit')}>14 Roastery Lane</a></li>
            <li><a href="#visit" onClick={(e) => scrollTo(e, 'visit')}>hello@wakethebeans.coffee</a></li>
          </ul></div>
          <div><h4>The Sunday Pour — Newsletter</h4>
            <p style={{ marginBottom: 16 }}>One email a week: what&apos;s roasting, what&apos;s blooming, first dibs on tasting seats.</p>
            {subscribed ? <p className="newsletter-done">You&apos;re in ✓ First pour lands Sunday.</p> : (
              <form className="newsletter" onSubmit={(e) => { e.preventDefault(); setSubscribed(true) }}>
                <input type="email" required placeholder="your@email.com" aria-label="Email address" />
                <button type="submit">Join</button>
              </form>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Wake The Beans Coffee Roasters. All rights reserved.</span>
          <span>Roasted with patience · Brewed with intent</span>
        </div>
      </footer>
    </div>
  )
}
