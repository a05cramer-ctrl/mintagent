import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import mintaLogo from './image.png'
import mintaSecond from './image copy.png'
import './App.css'

// ── Fade-up animation helper ──────────────────────────────────────────────────
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </motion.div>
  )
}

const CA = 'BV6cM842e1gi2ocn9W2N2W3WpEa5GvmLtwTfSt8ypump'

function CopyCA() {
  const [copied, setCopied] = useState(false)
  const copy = useCallback(() => {
    navigator.clipboard.writeText(CA)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [])
  return (
    <button
      onClick={copy}
      className="flex items-center gap-2 card-border px-4 py-2.5 rounded-xl hover:border-[rgba(0,230,118,0.4)] transition-all duration-200 group cursor-pointer"
    >
      <span className="text-xs text-slate-500 font-mono">CA:</span>
      <span className="text-xs font-mono text-slate-300 tracking-wide">
        {CA.slice(0, 6)}...{CA.slice(-6)}
      </span>
      <span className="text-xs font-mono text-[#00e676] opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        {copied ? '✓ Copied' : 'Copy'}
      </span>
      {copied && <span className="text-[#00e676] text-xs">✓</span>}
    </button>
  )
}

// ── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(10,14,26,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,230,118,0.1)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={mintaLogo} alt="MintAgent" className="w-8 h-8 rounded-md" />
          <span className="font-bold text-white text-lg tracking-tight">MintAgent</span>
          <span className="text-xs font-mono text-[#00e676] bg-[rgba(0,230,118,0.1)] border border-[rgba(0,230,118,0.2)] px-2 py-0.5 rounded">$MINTA</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          {['About', 'How It Works', 'Tokenomics', 'Roadmap'].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/ /g, '-')}`}
              className="hover:text-[#00e676] transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>
        <a href="#activate" className="btn-primary text-sm py-2 px-4">Activate MINTA</a>
      </div>
    </nav>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden pt-16">
      {/* background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,230,118,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,230,118,1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      {/* scan line */}
      <div className="scan-line" />

      {/* radial glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,230,118,0.07) 0%, transparent 70%)' }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative mb-6">
          <img src={mintaLogo} alt="MintAgent" className="w-24 h-24 rounded-2xl shadow-2xl" style={{ boxShadow: '0 0 40px rgba(0,230,118,0.25)' }} />
          <span className="absolute -top-2 -right-2 flex items-center gap-1">
            <span className="pulse-dot" />
          </span>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs font-mono text-[#00e676] tracking-widest uppercase">$MINTA — Live</span>
        </div>

        <div className="mb-6">
          <CopyCA />
        </div>

        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-none mb-4">
          Always <span className="glow-text">Early.</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-400 font-light max-w-xl mb-2">
          Before the market moves.
        </p>
        <p className="text-base text-slate-500 max-w-lg mb-10">
          MintAgent scans every new token deployment on-chain, in real time — so you see opportunities before anyone else.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href="#activate" className="btn-primary text-base">Activate MINTA</a>
          <a href="#how-it-works" className="btn-outline text-base">View Dashboard</a>
          <a href="https://x.com/MintA78482" target="_blank" rel="noopener noreferrer" className="btn-primary text-base flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.629L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            Twitter
          </a>
          <a href="#" className="btn-outline text-base flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            Chart
          </a>
        </div>

        {/* live stats row */}
        <div className="flex flex-wrap justify-center gap-6 mt-14 text-center">
          {[
            { label: 'Contracts Scanned', value: '1,248' },
            { label: 'Alerts Triggered', value: '394' },
            { label: 'Chains Monitored', value: '6' },
          ].map(stat => (
            <div key={stat.label} className="card-border px-6 py-3 min-w-[130px]">
              <div className="text-2xl font-bold text-[#00e676]">{stat.value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

// ── About ─────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <div>
            <span className="text-xs font-mono text-[#00e676] tracking-widest uppercase mb-3 block">About</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              The Agent That<br />Never Sleeps.
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              MintAgent is an autonomous on-chain monitoring system that tracks new token deployments across major blockchain networks the moment they go live.
            </p>
            <p className="text-slate-400 leading-relaxed mb-4">
              Using automated on-chain analysis, MintAgent filters signal from noise — detecting high-potential launches, liquidity events, and mint activity before they trend.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Built for serious traders who understand that in crypto, seconds matter.
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="relative">
            <img
              src={mintaSecond}
              alt="MintAgent platform"
              className="rounded-2xl w-full"
              style={{ boxShadow: '0 0 60px rgba(0,230,118,0.12)' }}
            />
            <div className="absolute inset-0 rounded-2xl" style={{ background: 'linear-gradient(135deg, rgba(0,230,118,0.05) 0%, transparent 60%)' }} />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── How It Works ──────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Real-Time Monitoring',
      description: 'MintAgent listens to every new contract deployment across supported chains — 24/7, with zero downtime.',
      icon: '◉',
    },
    {
      number: '02',
      title: 'Smart Filtering',
      description: 'Automated scoring removes rug patterns, honeypots, and low-signal noise — surfacing only credible opportunities.',
      icon: '⬡',
    },
    {
      number: '03',
      title: 'Automated Alerts',
      description: 'Qualified signals are pushed instantly via the MINTA network — directly to holders before the market reacts.',
      icon: '◈',
    },
  ]

  return (
    <section id="how-it-works" className="py-28 px-6 relative">
      <div className="absolute inset-0 opacity-[0.03]" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, #00e676 0%, transparent 70%)' }} />
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-[#00e676] tracking-widest uppercase mb-3 block">How It Works</span>
            <h2 className="text-4xl md:text-5xl font-black text-white">Three Steps. Zero Lag.</h2>
          </div>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.1}>
              <div className="card-border p-7 h-full hover:border-[rgba(0,230,118,0.35)] transition-all duration-300 group relative overflow-hidden">
                <div className="text-3xl mb-4 text-[#00e676]">{step.icon}</div>
                <div className="text-xs font-mono text-slate-600 mb-2">{step.number}</div>
                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#00e676] to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Token Utility ─────────────────────────────────────────────────────────────
function TokenUtility() {
  const utilities = [
    { icon: '◉', title: 'Agent Network Access', description: 'MINTA holders gain direct access to the agent monitoring network and real-time signal feed.' },
    { icon: '◈', title: 'Staking Rewards', description: 'Stake MINTA to earn yield from protocol activity and transaction fees across supported chains.' },
    { icon: '⬡', title: 'Governance', description: 'Vote on protocol parameters, supported chains, filter logic upgrades, and treasury allocation.' },
    { icon: '◇', title: 'Premium Monitoring', description: 'Unlock advanced filters, custom alert thresholds, and API access for automated trading systems.' },
  ]

  return (
    <section id="token-utility" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-[#00e676] tracking-widest uppercase mb-3 block">Token Utility</span>
            <h2 className="text-4xl md:text-5xl font-black text-white">MINTA Powers the Network.</h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">Every feature, every signal, every advantage — runs on MINTA.</p>
          </div>
        </FadeIn>
        <div className="grid sm:grid-cols-2 gap-6">
          {utilities.map((u, i) => (
            <FadeIn key={u.title} delay={i * 0.08}>
              <div className="card-border p-7 flex gap-5 hover:border-[rgba(0,230,118,0.3)] transition-all duration-300 group">
                <div className="text-2xl text-[#00e676] shrink-0 mt-0.5">{u.icon}</div>
                <div>
                  <h3 className="text-white font-bold mb-2">{u.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{u.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Tokenomics ────────────────────────────────────────────────────────────────
function Tokenomics() {
  const data = [
    { label: 'Total Supply', value: '1,000,000,000', sub: 'MINTA', accent: true },
    { label: 'Liquidity Pool', value: '40%', sub: '400M tokens locked' },
    { label: 'Ecosystem Incentives', value: '25%', sub: '250M for rewards & growth' },
    { label: 'Team & Dev', value: '15%', sub: 'Vested 18 months' },
    { label: 'Community & Airdrops', value: '12%', sub: '120M for early adopters' },
    { label: 'Reserve', value: '8%', sub: 'Strategic allocation' },
  ]

  return (
    <section id="tokenomics" className="py-28 px-6 relative">
      <div className="absolute inset-0 opacity-[0.025]" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 100%, #00e676 0%, transparent 70%)' }} />
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-[#00e676] tracking-widest uppercase mb-3 block">Tokenomics</span>
            <h2 className="text-4xl md:text-5xl font-black text-white">Clean. Transparent. Fair.</h2>
          </div>
        </FadeIn>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {data.map((item, i) => (
            <FadeIn key={item.label} delay={i * 0.07}>
              <div className={`card-border p-6 text-center hover:border-[rgba(0,230,118,0.35)] transition-all duration-300 ${item.accent ? 'border-[rgba(0,230,118,0.3)]' : ''}`}>
                <div className={`text-3xl font-black mb-1 ${item.accent ? 'glow-text' : 'text-white'}`}>{item.value}</div>
                <div className="text-white font-semibold text-sm mb-1">{item.label}</div>
                <div className="text-slate-500 text-xs">{item.sub}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Roadmap ───────────────────────────────────────────────────────────────────
function Roadmap() {
  const phases = [
    {
      phase: 'Phase 1',
      title: 'Deployment',
      status: 'complete',
      items: ['Token launch on-chain', 'Liquidity pool creation', 'Initial smart contract audit', 'Website & community launch'],
    },
    {
      phase: 'Phase 2',
      title: 'Monitoring Engine',
      status: 'active',
      items: ['Core scanning engine live', 'Real-time alert system', 'Dashboard beta release', 'MINTA holder early access'],
    },
    {
      phase: 'Phase 3',
      title: 'Multi-Chain Tracking',
      status: 'upcoming',
      items: ['Expand to 6+ chains', 'Cross-chain signal aggregation', 'Custom filter builder', 'API access for holders'],
    },
    {
      phase: 'Phase 4',
      title: 'Autonomous Execution',
      status: 'upcoming',
      items: ['AI-powered trade signals', 'Auto-execution module', 'Governance voting live', 'Full protocol decentralization'],
    },
  ]

  const statusStyle: Record<string, string> = {
    complete: 'text-[#00e676] border-[rgba(0,230,118,0.4)] bg-[rgba(0,230,118,0.08)]',
    active: 'text-white border-[rgba(0,230,118,0.6)] bg-[rgba(0,230,118,0.12)]',
    upcoming: 'text-slate-500 border-[rgba(255,255,255,0.08)] bg-transparent',
  }

  const statusLabel: Record<string, string> = {
    complete: 'Complete',
    active: 'Active',
    upcoming: 'Upcoming',
  }

  return (
    <section id="roadmap" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="text-center mb-16">
            <span className="text-xs font-mono text-[#00e676] tracking-widest uppercase mb-3 block">Roadmap</span>
            <h2 className="text-4xl md:text-5xl font-black text-white">The Plan. On-Chain.</h2>
          </div>
        </FadeIn>
        <div className="grid sm:grid-cols-2 gap-6">
          {phases.map((phase, i) => (
            <FadeIn key={phase.phase} delay={i * 0.1}>
              <div className={`card-border p-7 h-full transition-all duration-300 ${phase.status === 'active' ? 'border-[rgba(0,230,118,0.3)]' : 'hover:border-[rgba(0,230,118,0.2)]'}`}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-xs font-mono text-slate-500 mb-1">{phase.phase}</div>
                    <div className="text-white font-bold text-lg">{phase.title}</div>
                  </div>
                  <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${statusStyle[phase.status]}`}>
                    {statusLabel[phase.status]}
                  </span>
                </div>
                <ul className="space-y-2">
                  {phase.items.map(item => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-slate-400">
                      <span className={`text-xs shrink-0 ${phase.status === 'complete' ? 'text-[#00e676]' : phase.status === 'active' ? 'text-[#00e676]' : 'text-slate-600'}`}>
                        {phase.status === 'complete' ? '✓' : '→'}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Community ─────────────────────────────────────────────────────────────────
function Community() {
  return (
    <section id="community" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05]" style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, #00e676 0%, transparent 70%)' }} />
      <div className="scan-line" />
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <FadeIn>
          <span className="text-xs font-mono text-[#00e676] tracking-widest uppercase mb-4 block">Community</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4">The Watchlist.</h2>
          <p className="text-slate-400 text-lg mb-2">
            A network of holders, traders, and analysts watching the same feed.
          </p>
          <p className="text-slate-500 mb-10 max-w-lg mx-auto">
            Join the MINTA community and get early access to signals, governance votes, and protocol updates before they go public.
          </p>
          <div className="flex flex-wrap justify-center gap-4" id="activate">
            <a href="#" className="btn-primary text-base">Join Telegram</a>
            <a href="https://x.com/MintA78482" target="_blank" rel="noopener noreferrer" className="btn-outline text-base">Follow on X</a>
          </div>

          {/* live community stats */}
          <div className="flex flex-wrap justify-center gap-6 mt-14">
            {[
              { label: 'Watchlist Members', value: '4,820' },
              { label: 'Signals This Week', value: '127' },
              { label: 'Avg Response Time', value: '<2s' },
            ].map(stat => (
              <div key={stat.label} className="card-border px-6 py-3 min-w-[140px] text-center">
                <div className="text-2xl font-bold text-[#00e676]">{stat.value}</div>
                <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-[rgba(0,230,118,0.08)] py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={mintaLogo} alt="MintAgent" className="w-7 h-7 rounded-md" />
          <span className="text-white font-bold">MintAgent</span>
          <span className="text-xs font-mono text-[#00e676] opacity-60">$MINTA</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <p className="text-slate-600 text-sm text-center">
            © 2025 MintAgent. Not financial advice. Always DYOR.
          </p>
          <p className="text-xs font-mono text-slate-700">CA: {CA}</p>
        </div>
        <div className="flex gap-5 text-sm text-slate-500">
          <a href="#" className="hover:text-[#00e676] transition-colors">Telegram</a>
          <a href="https://x.com/MintA78482" target="_blank" rel="noopener noreferrer" className="hover:text-[#00e676] transition-colors">X / Twitter</a>
          <a href="#" className="hover:text-[#00e676] transition-colors">Docs</a>
        </div>
      </div>
    </footer>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <TokenUtility />
        <Tokenomics />
        <Roadmap />
        <Community />
      </main>
      <Footer />
    </>
  )
}

export default App
