import Head from 'next/head'
import { useEffect, useRef, useState } from 'react'

const useInView = (threshold = 0.12) => {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

const Reveal = ({ children, delay = 0, from = 'bottom', className = '', style = {} }) => {
  const [ref, inView] = useInView()
  const transforms = { bottom: 'translateY(24px)', left: 'translateX(-28px)', right: 'translateX(28px)' }
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translate(0)' : transforms[from],
      transition: `opacity 0.65s ease ${delay}s, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
      ...style
    }}>
      {children}
    </div>
  )
}

const SkillBar = ({ skill, pct, delay }) => {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} style={{ marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
        <span style={{ fontSize: '0.76rem', color: 'var(--ink-2)', fontFamily: 'var(--font-body)' }}>{skill}</span>
        <span style={{ fontSize: '0.68rem', color: 'var(--rust)', fontFamily: 'var(--font-mono)' }}>{pct}%</span>
      </div>
      <div style={{ height: '4px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: '4px',
          background: 'linear-gradient(90deg, var(--rust), var(--rust-light))',
          width: inView ? `${pct}%` : '0%',
          transition: `width 1.3s cubic-bezier(0.22,1,0.36,1) ${delay}s`
        }} />
      </div>
    </div>
  )
}

const TlItem = ({ side, year, title, sub, points, index }) => {
  const [ref, inView] = useInView(0.12)
  return (
    <div ref={ref} style={{
      display: 'grid', gridTemplateColumns: '1fr 64px 1fr',
      marginBottom: '2.8rem',
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateX(0)' : `translateX(${side === 'left' ? '-36px' : '36px'})`,
      transition: `all 0.7s cubic-bezier(0.22,1,0.36,1) ${index * 0.12}s`
    }}>
      {side === 'left' ? (
        <>
          <Card style={{ marginRight: '0.5rem' }} year={year} title={title} sub={sub} points={points} />
          <NodeCol />
          <div />
        </>
      ) : (
        <>
          <div />
          <NodeCol />
          <Card style={{ marginLeft: '0.5rem' }} year={year} title={title} sub={sub} points={points} />
        </>
      )}
    </div>
  )
}

const NodeCol = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--bg-card)', border: '2.5px solid var(--rust)', boxShadow: '0 0 0 4px rgba(184,92,42,0.12)', flexShrink: 0, marginTop: '1.4rem' }} />
    <div style={{ flex: 1, width: '1px', background: 'linear-gradient(to bottom, var(--rust), transparent)', marginTop: '5px', opacity: 0.35 }} />
  </div>
)

const Card = ({ year, title, sub, points, style = {} }) => (
  <div style={{
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    padding: '1.3rem 1.6rem', borderRadius: '4px',
    boxShadow: '0 2px 12px rgba(26,22,18,0.07)',
    ...style
  }}>
    <div style={{ fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--rust)', fontFamily: 'var(--font-mono)', marginBottom: '0.35rem' }}>{year}</div>
    <div style={{ fontSize: '0.98rem', fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--ink)', marginBottom: '0.2rem' }}>{title}</div>
    <div style={{ fontSize: '0.75rem', color: 'var(--ink-3)', fontStyle: 'italic', marginBottom: '0.7rem' }}>{sub}</div>
    {points.map((p, i) => (
      <div key={i} style={{ fontSize: '0.75rem', color: 'var(--ink-2)', marginBottom: '0.28rem', lineHeight: 1.5, paddingLeft: '0.9rem', position: 'relative' }}>
        <span style={{ position: 'absolute', left: 0, color: 'var(--rust)', fontSize: '0.65rem' }}>—</span>{p}
      </div>
    ))}
  </div>
)

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    const fn = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <Head>
        <title>Do Thi Huong Lan – Urban Planning Portfolio</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Final-year student combining urban planning expertise with cross-cultural fluency across Vietnamese, Chinese, and English" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=IBM+Plex+Mono:wght@400;500&family=Noto+Serif+SC:wght@400;700&family=IBM+Plex+Sans:wght@300;400;500&display=swap" rel="stylesheet" />
      </Head>
      <style jsx global>{`
        :root {
          --bg:#faf8f4; --bg-alt:#f3efe8; --bg-card:#ffffff;
          --ink:#1a1612; --ink-2:#3d352c; --ink-3:#7a6e63; --ink-4:#b3a99d;
          --rust:#b85c2a; --rust-light:#e8784a; --rust-pale:#fdf0ea;
          --teal:#2a6b72; --teal-light:#e8f4f5;
          --border:#e0d9d0; --border-strong:#c9bfb3;
          --font-display:'Playfair Display','Noto Serif SC',serif;
          --font-body:'IBM Plex Sans',sans-serif;
          --font-mono:'IBM Plex Mono',monospace;
        }
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{background:var(--bg);color:var(--ink);font-family:var(--font-body)}
        ::selection{background:#f4d4c0}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:var(--bg-alt)}
        ::-webkit-scrollbar-thumb{background:var(--rust);border-radius:2px}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes fade-down{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fade-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .ht1{animation:fade-down 0.9s ease 0.2s both}
        .ht2{animation:fade-down 0.85s ease 0.45s both}
        .ht3{animation:fade-up 0.8s ease 0.65s both}
        .ht4{animation:fade-up 0.8s ease 0.85s both}
        .ht5{animation:fade-up 0.8s ease 1.05s both}
        .nav-link{position:relative;background:none;border:none;cursor:pointer;font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.18em;text-transform:uppercase;transition:color 0.3s}
        .nav-link::after{content:'';position:absolute;bottom:-3px;left:0;width:0;height:1px;background:var(--rust);transition:width 0.3s}
        .nav-link:hover::after{width:100%}
        .tl-axis{position:absolute;left:50%;top:0;bottom:0;width:1px;background:linear-gradient(to bottom,transparent,var(--border-strong) 8%,var(--border-strong) 92%,transparent);transform:translateX(-50%)}
        .scroll-hint-mobile{display:flex}
        
        @media(max-width:1024px){
          section{padding:5rem 2.5rem!important}
        }
        
        @media(max-width:768px){
          nav{padding:0.8rem 1.2rem!important}
          .nav-logo{font-size:0.85rem!important}
          .nav-links-wrap{display:none!important}
          #home{padding:5rem 1.5rem 3rem!important;min-height:85vh!important}
          #home .hero-svg{display:none!important}
          .scroll-hint-mobile{display:none!important}
          section{padding:4rem 1.5rem!important}
          .about-grid,.skills-grid{grid-template-columns:1fr!important;gap:2.5rem!important}
          .tl-axis{left:24px!important;transform:none!important}
          .tl-item{grid-template-columns:48px 1fr!important;margin-bottom:2rem!important}
          .tl-item>div:first-child{display:none!important}
          .tl-card{margin:0!important}
          .proj-grid{grid-template-columns:1fr!important;gap:1rem!important}
          .paper{grid-template-columns:1fr!important}
          .paper-badge{writing-mode:horizontal-tb!important;transform:none!important;padding:0.8rem!important}
          footer{flex-direction:column!important;text-align:center!important;padding:2.5rem 1.5rem!important}
          .footer-left,.footer-right{text-align:center!important}
        }
        
        @media(max-width:480px){
          nav{padding:0.7rem 1rem!important}
          .nav-logo{font-size:0.75rem!important}
          #home{padding:4rem 1rem 2rem!important}
          section{padding:3rem 1rem!important}
          .hero-title{font-size:2.5rem!important;line-height:1.05!important}
          .hero-cn{font-size:1rem!important}
          .hero-role{font-size:0.5rem!important;letter-spacing:0.12em!important}
          button{padding:0.7rem 1.5rem!important;font-size:0.62rem!important}
          h2{font-size:1.8rem!important}
          .proj-grid{gap:0.8rem!important}
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '1rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: scrollY > 50 ? 'rgba(250,248,244,0.95)' : 'transparent',
        backdropFilter: scrollY > 50 ? 'blur(12px)' : 'none',
        borderBottom: scrollY > 50 ? '1px solid var(--border)' : '1px solid transparent',
        boxShadow: scrollY > 50 ? '0 2px 20px rgba(26,22,18,0.07)' : 'none',
        transition: 'all 0.4s'
      }}>
        <div className="nav-logo" style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--rust)', letterSpacing: '0.05em' }}>杜蕙兰 · DHLan</div>
        <div className="nav-links-wrap" style={{ display: 'flex', gap: '2.5rem' }}>
          {['about', 'experience', 'projects', 'research', 'skills'].map(s => (
            <button key={s} className="nav-link" onClick={() => scrollTo(s)} style={{ color: 'var(--ink-3)' }}
              onMouseEnter={e => e.target.style.color = 'var(--rust)'}
              onMouseLeave={e => e.target.style.color = 'var(--ink-3)'}
            >{s}</button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="home" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '8rem 4rem 4rem', position: 'relative', overflow: 'hidden' }}>
        <div className="hero-svg" style={{ position: 'absolute', top: 0, right: 0, width: '45vw', height: '100vh', overflow: 'hidden', pointerEvents: 'none' }}>
          <svg width="100%" height="100%" viewBox="0 0 600 900" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
            <defs><pattern id="dot" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#b85c2a" opacity="0.18"/></pattern></defs>
            <rect width="100%" height="100%" fill="url(#dot)"/>
            <rect x="60" y="80" width="480" height="740" rx="4" fill="none" stroke="#b85c2a" strokeWidth="0.7" opacity="0.2"/>
            <circle cx="400" cy="460" r="200" fill="none" stroke="#b85c2a" strokeWidth="0.6" opacity="0.12"/>
            <circle cx="400" cy="460" r="120" fill="rgba(184,92,42,0.04)"/>
            <line x1="0" y1="450" x2="600" y2="450" stroke="#b85c2a" strokeWidth="0.5" strokeDasharray="6 12" opacity="0.2"/>
          </svg>
        </div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '680px' }}>
          <div className="ht1 hero-role" style={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: 'var(--rust)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '1.2rem' }}>Urban Planner / Project Coordinator / Researcher</div>
          <div className="ht2 hero-title" style={{ fontSize: 'clamp(2.8rem,8vw,7rem)', fontFamily: 'var(--font-display)', fontWeight: 700, lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: '0.6rem' }}>
            DO THI<br /><em style={{ color: 'var(--rust)' }}>HUONG LAN</em>
          </div>
          <div className="ht2 hero-cn" style={{ fontSize: 'clamp(0.9rem,2.5vw,1.6rem)', fontFamily: "'Noto Serif SC', serif", color: 'var(--rust)', letterSpacing: '0.25em', marginTop: '0.6rem', marginBottom: '1rem' }}>杜蕙兰</div>
          <div className="ht3" style={{ width: '60px', height: '2px', background: 'var(--rust)', marginBottom: '1.2rem' }} />
          <div className="ht3" style={{ fontSize: 'clamp(0.58rem,1.8vw,0.72rem)', letterSpacing: '0.15em', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', marginBottom: '1.6rem', textTransform: 'uppercase' }}>Smart Cities · International Joint Ventures · Trilingual</div>
          <div className="ht4" style={{ maxWidth: '520px', fontSize: 'clamp(0.85rem,2vw,0.95rem)', color: 'var(--ink-2)', lineHeight: 1.85, marginBottom: '2.5rem', fontWeight: 300 }}>
            Final-year student combining urban planning expertise with cross-cultural fluency across Vietnamese, Chinese, and English — driving seamless international project coordination from concept to compliance.
          </div>
          <div className="ht5" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button onClick={() => scrollTo('experience')} style={{ background: 'var(--rust)', color: '#fff', border: 'none', padding: '0.8rem 2.2rem', fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'var(--font-mono)', borderRadius: '2px', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.target.style.background = 'var(--rust-light)'; e.target.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.target.style.background = 'var(--rust)'; e.target.style.transform = 'translateY(0)' }}
            >Explore Timeline</button>
            <button onClick={() => scrollTo('skills')} style={{ background: 'transparent', color: 'var(--rust)', border: '1.5px solid var(--rust)', padding: '0.8rem 2.2rem', fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', cursor: 'pointer', fontFamily: 'var(--font-mono)', borderRadius: '2px', transition: 'all 0.3s' }}
              onMouseEnter={e => { e.target.style.background = 'var(--rust-pale)'; e.target.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.transform = 'translateY(0)' }}
            >Skills & Languages</button>
          </div>
        </div>
        <div className="scroll-hint-mobile" style={{ position: 'absolute', bottom: '2.5rem', left: '4rem', display: 'flex', alignItems: 'center', gap: '0.8rem', animation: 'float 2.8s ease-in-out infinite' }}>
          <div style={{ width: '36px', height: '1px', background: 'var(--rust)', opacity: 0.5 }} />
          <div style={{ fontSize: '0.58rem', letterSpacing: '0.2em', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>SCROLL TO EXPLORE</div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: '7rem 4rem', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
          <Reveal><div style={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: 'var(--rust)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.7rem' }}>01 / About</div></Reveal>
          <Reveal delay={0.08}><h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontFamily: 'var(--font-display)', fontWeight: 700, lineHeight: 1.1, marginBottom: '2.8rem' }}>Smart Cities.<br /><em style={{ color: 'var(--rust)' }}>Human Scale.</em></h2></Reveal>
          <div className="about-grid" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <Reveal from="left" delay={0.1}>
              <p style={{ fontSize: '0.93rem', lineHeight: 1.9, color: 'var(--ink-2)', marginBottom: '1.1rem', fontWeight: 300 }}>Final-year student in Smart and Sustainable Urban Management at Vietnam National University, Hanoi — bridging the gap between international planning concepts and Vietnamese statutory reality.</p>
              <p style={{ fontSize: '0.93rem', lineHeight: 1.9, color: 'var(--ink-2)', marginBottom: '1.1rem', fontWeight: 300 }}>My work as Project Coordinator Intern for joint ventures between Shanghai Tongji Urban Planning & Design Institute and Vietnamese partners gave me a rare vantage point: moving fluidly between Chinese, English, and Vietnamese in language, culture, and regulatory framework.</p>
              <p style={{ fontSize: '0.93rem', lineHeight: 1.9, color: 'var(--ink-2)', fontWeight: 300 }}>Authored 4 academic papers, coordinated award-winning competition entries, and served as trilingual interpreter for high-level governmental meetings.</p>
              <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginTop: '1.8rem' }}>
                {['Hanoi, Vietnam', 'hlanworkplace68@gmail.com', '+84 963 378 716', 'WeChat: vn_duxianglan68'].map(t => (
                  <span key={t} style={{ fontSize: '0.68rem', padding: '0.4rem 0.9rem', border: '1px solid var(--border-strong)', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', borderRadius: '2px', background: 'var(--bg-card)' }}>{t}</span>
                ))}
              </div>
            </Reveal>
            <Reveal from="right" delay={0.2}>
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: '0 4px 24px rgba(26,22,18,0.07)', overflow: 'hidden' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                  {[{ n: '4', l: 'Intl Projects' }, { n: '4', l: 'Publications' }, { n: '3', l: 'Languages' }, { n: '$4K', l: 'ADF Scholar' }].map(({ n, l }, i) => (
                    <div key={l} style={{ padding: '1.5rem', textAlign: 'center', borderBottom: i < 2 ? '1px solid var(--border)' : '', borderRight: i % 2 === 0 ? '1px solid var(--border)' : '' }}>
                      <div style={{ fontSize: '2.2rem', fontFamily: 'var(--font-display)', color: 'var(--rust)', fontWeight: 700, lineHeight: 1 }}>{n}</div>
                      <div style={{ fontSize: '0.58rem', letterSpacing: '0.12em', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', marginTop: '0.35rem', textTransform: 'uppercase' }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section id="experience" style={{ padding: '7rem 4rem', background: 'var(--bg-alt)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <Reveal><div style={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: 'var(--rust)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.7rem' }}>02 / Timeline</div></Reveal>
            <Reveal delay={0.08}><h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '0.5rem' }}>Experience &amp; <em style={{ color: 'var(--rust)' }}>Education</em></h2></Reveal>
            <Reveal delay={0.16}><p style={{ fontSize: '0.68rem', letterSpacing: '0.18em', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>CHRONOLOGICAL JOURNEY · 2022–2025</p></Reveal>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="tl-axis" />
            <TlItem side="left" index={0} year="SEP 2022 – 2026" title="Final Year – Urban Management" sub="Vietnam National University, Hanoi" points={['Smart & Sustainable Urban Management', 'School of Interdisciplinary Sciences and Arts']} />
            <TlItem side="right" index={1} year="2022 – PRESENT" title="ADF Elite Scholarship" sub="Asian Development Foundation" points={['4 consecutive years — total value $4,000 USD', 'Study Encouragement Scholarship (High Distinction)']} />
            <TlItem side="left" index={2} year="NOV 2023 – 2025" title="Project Coordinator Intern" sub="Tongji UPDI / PT Architects / VUPDA JV" points={['Progress Monitoring & Milestone Control', 'Cross-functional workflow optimization: CN consultants ↔ local teams', 'Vietnamese legal compliance & capacity profile preparation']} />
            <TlItem side="right" index={3} year="NOV 2023 – 2025" title="Assistant to Director (Vietnam Ops)" sub="Shanghai Tongji Urban Planning & Design Institute" points={['Strategic schedule management for Director\'s Vietnam missions', 'High-level ZH–EN–VI interpreting: Deputy Minister & VIUP President', 'Bridging TJUPDI leadership with Vietnamese partners']} />
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ padding: '7rem 4rem', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
          <Reveal><div style={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: 'var(--rust)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.7rem' }}>03 / Projects</div></Reveal>
          <Reveal delay={0.08}><h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontFamily: 'var(--font-display)', fontWeight: 700, lineHeight: 1.1, marginBottom: '2.8rem' }}>Key <em style={{ color: 'var(--rust)' }}>Competitions</em></h2></Reveal>
          <div className="proj-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '1.2rem' }}>
            {[
              { badge: 'Competition Entry', title: 'Dong Nai Provincial Administrative Center', loc: 'Dong Nai Province', role: 'Project Coordinator Intern' },
              { badge: '🥉 3rd Prize', title: 'Bien Hoa No.1 Industrial Zone Conversion', loc: 'Bien Hoa City', role: 'Project Coordinator Intern' },
              { badge: 'Consolation Prize', title: 'Thu Duc National Cultural History Park', loc: 'Thu Duc, Ho Chi Minh City', role: 'Project Coordinator Intern' },
              { badge: 'Top 8', title: 'Binh Quoi – Thanh Da Peninsula', loc: 'Ho Chi Minh City', role: 'Coordination Assistant Intern' },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', padding: '1.5rem', borderRadius: '4px', height: '100%', transition: 'all 0.3s', cursor: 'default' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--rust)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(184,92,42,0.1)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
                >
                  <div style={{ display: 'inline-block', fontSize: '0.58rem', letterSpacing: '0.12em', padding: '0.22rem 0.6rem', borderRadius: '20px', background: 'var(--rust-pale)', color: 'var(--rust)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.8rem' }}>{p.badge}</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, fontFamily: 'var(--font-display)', marginBottom: '0.35rem', lineHeight: 1.35, color: 'var(--ink)' }}>{p.title}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', marginBottom: '0.7rem' }}>{p.loc}</div>
                  <div style={{ height: '1px', background: 'var(--border)', margin: '0.7rem 0' }} />
                  <div style={{ fontSize: '0.7rem', color: 'var(--ink-3)', fontStyle: 'italic' }}>{p.role}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" style={{ padding: '7rem 4rem', background: 'var(--teal-light)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <Reveal><div style={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: 'var(--rust)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.7rem' }}>04 / Research</div></Reveal>
          <Reveal delay={0.08}><h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontFamily: 'var(--font-display)', fontWeight: 700, lineHeight: 1.1, marginBottom: '2.8rem' }}>Scientific <em style={{ color: 'var(--rust)' }}>Publications</em></h2></Reveal>
          <div style={{ display: 'grid', gap: '1.1rem' }}>
            {[
              { type: 'International', venue: '1st International Conference on Green Transformation 2024', title: 'Green Transformation of Port Planning in China: Current Status, Directions, and Lessons for Vietnam', authors: 'Theanh Dinh, Huong Lan Thi Do, Mai Chi Nguyen, Ngoc Huyen Hoang' },
              { type: 'International', venue: 'International Planning History Society Proceedings, 20(1), 1453–1470', title: 'Location, Function, Boundaries: Tracking the History of Urban Expansion in Hanoi, 1960–2020', authors: 'Vu, H. D., Do, T. H. L., & Hoang, T. T. T.' },
              { type: 'National', venue: 'Journal of Urban Planning & Construction, VIUP No. 135, pp. 39–53', title: 'Application of Artificial Intelligence in Smart City Design: Insights from Chinese Experience', authors: 'Dinh, T. A., Do, T. H. L., Hoang, T. T. T., Tran, A. N., Pham, H. D., & Dinh, V. T.' },
              { type: 'National', venue: "National Conference on Hanoi's Development and Urban History (1954–2024)", title: 'Village Development in the Context of Urbanization: Challenges and Solutions', authors: 'Vu, H. D., Do, T. H. L., & Hoang, T. T. T.' },
            ].map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="paper" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '4px', display: 'grid', gridTemplateColumns: '88px 1fr', overflow: 'hidden', boxShadow: '0 2px 10px rgba(26,22,18,0.07)', transition: 'box-shadow 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 6px 24px rgba(42,107,114,0.12)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = '0 2px 10px rgba(26,22,18,0.07)'}
                >
                  <div className="paper-badge" style={{ background: 'var(--teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <span style={{ fontSize: '0.58rem', letterSpacing: '0.1em', color: '#fff', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.6, writingMode: 'vertical-lr', transform: 'rotate(180deg)' }}>{p.type}</span>
                  </div>
                  <div style={{ padding: '1.2rem 1.5rem' }}>
                    <div style={{ fontSize: '0.62rem', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', marginBottom: '0.35rem' }}>{p.venue}</div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--ink)', marginBottom: '0.4rem', lineHeight: 1.4 }}>{p.title}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--ink-3)', fontStyle: 'italic' }}>{p.authors}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: '7rem 4rem', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
          <Reveal><div style={{ fontSize: '0.6rem', letterSpacing: '0.28em', color: 'var(--rust)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.7rem' }}>05 / Capabilities</div></Reveal>
          <Reveal delay={0.08}><h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontFamily: 'var(--font-display)', fontWeight: 700, lineHeight: 1.1, marginBottom: '2.8rem' }}>Skills &amp; <em style={{ color: 'var(--rust)' }}>Languages</em></h2></Reveal>
          <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
            <div>
              <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Professional Skills</div>
              {[
                { skill: 'Workflow Coordination', pct: 92 },
                { skill: 'Legal Compliance Research', pct: 85 },
                { skill: 'Administrative Documentation', pct: 88 },
                { skill: 'GIS Mapping (Basic)', pct: 65 },
                { skill: 'Stakeholder Management', pct: 90 },
                { skill: 'Cross-cultural Communication', pct: 95 },
                { skill: 'Microsoft Office Suite', pct: 90 },
                { skill: 'ClickUp / PM Tools', pct: 78 },
              ].map((s, i) => <SkillBar key={s.skill} {...s} delay={i * 0.07} />)}
            </div>
            <div>
              <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Languages</div>
              {[
                { name: 'Vietnamese', lvl: 'Native', pct: 100 },
                { name: 'Chinese (Mandarin)', lvl: 'HSK 4', pct: 82 },
                { name: 'English', lvl: 'C1', pct: 85 },
              ].map(({ name, lvl, pct }, i) => (
                <Reveal key={name} delay={i * 0.1}>
                  <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', padding: '1.2rem 1.5rem', borderRadius: '4px', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.3s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--rust)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,22,18,0.07)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}
                  >
                    <div>
                      <div style={{ fontSize: '1rem', fontFamily: 'var(--font-display)', fontWeight: 600, color: 'var(--ink)' }}>{name}</div>
                      <div style={{ fontSize: '0.62rem', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>{lvl}</div>
                    </div>
                    <div style={{ fontSize: '1.9rem', fontFamily: 'var(--font-display)', color: 'var(--rust)', fontWeight: 700, lineHeight: 1 }}>{pct}%</div>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.3}>
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', padding: '1.3rem', borderRadius: '4px', marginTop: '1.5rem' }}>
                  <div style={{ fontSize: '0.6rem', letterSpacing: '0.15em', color: 'var(--rust)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Specialisations</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {['AI in Urban Design', 'GIS Mapping', 'Smart City Planning', 'Vietnamese Planning Law', 'International JV', 'ZH–EN–VI Interpretation'].map(tag => (
                      <span key={tag} style={{ fontSize: '0.62rem', padding: '0.3rem 0.7rem', border: '1px solid var(--border-strong)', color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', borderRadius: '2px', cursor: 'default', transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.target.style.background = 'var(--rust-pale)'; e.target.style.borderColor = 'var(--rust)'; e.target.style.color = 'var(--rust)' }}
                        onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.borderColor = 'var(--border-strong)'; e.target.style.color = 'var(--ink-3)' }}
                      >{tag}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '3.5rem 4rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div className="footer-left">
          <div style={{ fontSize: '1.6rem', color: 'var(--rust)', fontFamily: "'Noto Serif SC', serif" }}>杜蕙兰</div>
          <div style={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', marginTop: '0.3rem' }}>Do Thi Huong Lan · Urban Planner · Hanoi, Vietnam</div>
        </div>
        <div className="footer-right" style={{ textAlign: 'right', fontSize: '0.68rem', color: 'var(--ink-4)', fontFamily: 'var(--font-mono)', lineHeight: 1.8 }}>
          hlanworkplace68@gmail.com<br />
          +84 963 378 716 | +86 15221804690<br />
          WeChat: vn_duxianglan68
        </div>
      </footer>
    </>
  )
}
