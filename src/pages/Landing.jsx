import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import PawIcon from '../components/icons/PawIcon.jsx'

// ── Icons ──────────────────────────────────────────────────────

const CheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const StarIcon = () => <span style={{fontSize:'12px'}}>★</span>
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const LockIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" strokeWidth="2"/>
  </svg>
)

// ── Navbar ─────────────────────────────────────────────────────

function Navbar({ onStart }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-logo">
        <div className="nav-logo-icon">
          <PawIcon size={18} color="white" />
        </div>
        PawPlanner
      </div>

      <ul className="nav-links">
        <li><a href="#benefits">Benefits</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#testimonials">Testimonials</a></li>
        <li><a href="#pricing">Pricing</a></li>
      </ul>

      <div className="nav-actions">
        <button className="btn btn-ghost btn-sm" onClick={onStart}>Sign in</button>
        <button className="btn btn-primary btn-sm" onClick={onStart}>Start Free</button>
      </div>
    </nav>
  )
}

// ── Hero ───────────────────────────────────────────────────────

function Hero({ onStart }) {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-eyebrow">
        <PawIcon size={14} color="currentColor" />
        The premium planner for dog owners
      </div>
      <h1 className="hero-title">
        A calmer week,<br/>
        <span className="hero-title-accent">a happier dog.</span>
      </h1>
      <p className="hero-subtitle">
        PawPlanner is the beautiful weekly calendar designed for dog owners
        and pet care professionals who want to stay organized without the stress.
      </p>
      <div className="hero-actions">
        <button className="btn btn-primary btn-lg" onClick={onStart}>
          Plan My Week Free
          <ArrowRight />
        </button>
        <button className="btn btn-secondary btn-lg" onClick={onStart}>
          See how it works
        </button>
      </div>
      <div className="hero-social-proof">
        <div className="hero-avatars">
          {[
            { letter: 'S', bg: '#4A7C59' },
            { letter: 'M', bg: '#5B81A6' },
            { letter: 'A', bg: '#C4855A' },
            { letter: 'R', bg: '#7B6BA8' },
          ].map(({ letter, bg }) => (
            <div key={letter} className="hero-avatar" style={{ background: bg }}>{letter}</div>
          ))}
        </div>
        <span>Loved by <strong>2,400+</strong> dog owners worldwide</span>
      </div>

      {/* Calendar Preview */}
      <div className="hero-calendar-preview">
        <div className="preview-header">
          <div className="preview-dot" style={{ background: '#FF5F57' }} />
          <div className="preview-dot" style={{ background: '#FFBD2E' }} />
          <div className="preview-dot" style={{ background: '#28C840' }} />
          <span style={{ marginLeft: 8, fontSize: 12, color: 'var(--text-3)', fontWeight: 600 }}>
            PawPlanner — Week of April 7
          </span>
        </div>
        <CalendarMiniPreview />
      </div>
    </section>
  )
}

function CalendarMiniPreview() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const times = ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM']

  const events = {
    0: [{ top: 0, h: 40, cat: 'walk',     label: '🐕 Bruno Walk' },
        { top: 120, h: 28, cat: 'feeding', label: '🍽️ Breakfast' }],
    1: [{ top: 80, h: 56, cat: 'vet',      label: '🏥 Vet – Luna' }],
    2: [{ top: 4,  h: 60, cat: 'training', label: '🎓 Training' },
        { top: 120, h: 40, cat: 'walk',    label: '🐕 Park Walk' }],
    3: [{ top: 10, h: 36, cat: 'walk',     label: '🐕 Morning' }],
    4: [{ top: 76, h: 52, cat: 'training', label: '🎓 Agility' }],
    5: [{ top: 30, h: 72, cat: 'walk',     label: '🏞️ Forest Trail' }],
    6: [{ top: 50, h: 32, cat: 'walk',     label: '🐕 Rest Walk' }],
  }

  const catColors = {
    walk:     { bg: 'var(--cat-walk-bg)',     color: 'var(--cat-walk)',     border: 'var(--cat-walk)' },
    vet:      { bg: 'var(--cat-vet-bg)',      color: 'var(--cat-vet)',      border: 'var(--cat-vet)' },
    feeding:  { bg: 'var(--cat-feeding-bg)',  color: 'var(--cat-feeding)',  border: 'var(--cat-feeding)' },
    training: { bg: 'var(--cat-training-bg)', color: 'var(--cat-training)', border: 'var(--cat-training)' },
  }

  return (
    <div className="preview-grid">
      <div className="preview-time-col" style={{ paddingTop: 37 }}>
        {times.map(t => (
          <div key={t} className="preview-time" style={{ height: 40 }}>{t}</div>
        ))}
      </div>
      {days.map((day, i) => (
        <div key={day} className="preview-day-col">
          <div className={`preview-day-header ${i === 2 ? 'today' : ''}`}>{day}</div>
          <div style={{ position: 'relative', height: 200 }}>
            {times.map((_, ti) => (
              <div key={ti} style={{ height: 40, borderBottom: '1px solid var(--border-light)' }} />
            ))}
            {(events[i] || []).map((ev, ei) => {
              const c = catColors[ev.cat]
              return (
                <div
                  key={ei}
                  className="preview-event-block"
                  style={{
                    top: ev.top,
                    height: ev.h,
                    background: c.bg,
                    color: c.color,
                    borderLeft: `3px solid ${c.border}`,
                  }}
                >
                  {ev.label}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

// ── Stats Bar ──────────────────────────────────────────────────

function StatsBar() {
  const stats = [
    { value: '2,400+', label: 'Happy dog owners' },
    { value: '47K',    label: 'Walks scheduled' },
    { value: '4.9',    label: 'Average rating' },
    { value: '98%',    label: 'Retention rate' },
  ]
  return (
    <div className="stats-bar">
      <div className="container">
        <div className="stats-grid">
          {stats.map(s => (
            <div key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Benefits ───────────────────────────────────────────────────

function Benefits() {
  const benefits = [
    {
      icon: '🗓️',
      bg: 'var(--green-bg)',
      title: 'Never miss a walk again',
      desc: 'Your dog\'s routine is sacred. PawPlanner keeps every walk, feeding, and vet visit visible at a glance — so nothing falls through the cracks.',
    },
    {
      icon: '😌',
      bg: 'var(--blue-bg)',
      title: 'Less stress, more presence',
      desc: 'When your week is organized, you stop guessing and start enjoying. Spend less time planning and more time actually with your dog.',
    },
    {
      icon: '🐾',
      bg: 'var(--orange-bg)',
      title: 'Healthier, happier dogs',
      desc: 'Consistent routines lead to better behavior, less anxiety, and healthier dogs. Your planning directly impacts their wellbeing.',
    },
    {
      icon: '⚡',
      bg: 'var(--purple-bg)',
      title: 'Built for daily use',
      desc: 'Designed to be fast. Add an event in seconds, see your full week instantly. No learning curve, no bloat — just a beautiful planner.',
    },
  ]

  return (
    <section className="section" id="benefits">
      <div className="container">
        <div className="section-header center">
          <div className="section-label">Why PawPlanner</div>
          <h2 className="section-title">Everything your dog's week needs</h2>
          <p className="section-subtitle">
            From the morning walk to the evening vet check — one place for all of it.
          </p>
        </div>
        <div className="benefits-grid">
          {benefits.map(b => (
            <div key={b.title} className="benefit-card">
              <div className="benefit-icon" style={{ background: b.bg }}>
                {b.icon}
              </div>
              <div className="benefit-title">{b.title}</div>
              <div className="benefit-desc">{b.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Features ───────────────────────────────────────────────────

function FeatureVisualCalendar() {
  return (
    <div style={{ width: '100%' }}>
      <div style={{
        background: 'var(--surface)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-light)',
        overflow: 'hidden',
        fontSize: 11,
      }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)',
          borderBottom: '1px solid var(--border-light)',
          background: 'var(--surface-2)', padding: '8px 4px',
          textAlign: 'center', fontWeight: 700, color: 'var(--text-2)',
          letterSpacing: '0.04em', textTransform: 'uppercase',
        }}>
          {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
            <div key={d}>{d}</div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, padding: 8 }}>
          {[
            [{ cat:'walk', label:'Bruno Walk 7:30' }, { cat:'feeding', label:'Breakfast' }],
            [{ cat:'vet', label:'Vet – Luna 10am' }],
            [{ cat:'training', label:'Training 9am' }],
            [{ cat:'walk', label:'Park Walk 5pm' }, { cat:'feeding', label:'Dinner' }],
            [{ cat:'training', label:'Agility' }],
            [{ cat:'walk', label:'Forest Trail' }],
            [{ cat:'walk', label:'Rest Walk' }],
          ].map((evs, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {evs.map((e, j) => (
                <div key={j} className={`cat-${e.cat}`} style={{
                  padding: '3px 5px', borderRadius: 4,
                  fontSize: 10, fontWeight: 600, borderLeft: '2px solid currentColor',
                }}>
                  {e.label}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function FeatureVisualModal() {
  return (
    <div style={{
      background: 'var(--surface)',
      borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--border-light)',
      boxShadow: 'var(--shadow-lg)',
      padding: 24,
      width: '100%',
    }}>
      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, color: 'var(--text)' }}>
        Add Event
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ background: 'var(--surface-2)', borderRadius: 8, padding: '10px 12px', border: '1.5px solid var(--border)', fontSize: 13, color: 'var(--text)' }}>
          Morning Walk — Bruno 🐕
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {['07:30', '08:15'].map((t, i) => (
            <div key={i} style={{ background: 'var(--surface-2)', borderRadius: 8, padding: '10px 12px', border: '1.5px solid var(--border)', fontSize: 13, color: 'var(--text-2)' }}>
              {t}
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
          {[
            { cat:'walk', icon:'🐕', label:'Walk' },
            { cat:'vet', icon:'🏥', label:'Vet' },
            { cat:'feeding', icon:'🍽️', label:'Feed' },
            { cat:'training', icon:'🎓', label:'Train' },
          ].map(c => (
            <div key={c.cat} className={`category-option selected cat-${c.cat}`} style={{ display:'flex',flexDirection:'column',alignItems:'center',gap:4,padding:'8px 4px',borderRadius:8,fontSize:11,fontWeight:700,cursor:'default' }}>
              <span style={{fontSize:18}}>{c.icon}</span>
              {c.label}
            </div>
          ))}
        </div>
        <div style={{ background: 'var(--green)', borderRadius: 8, padding: '10px 12px', textAlign: 'center', color: 'white', fontWeight: 700, fontSize: 13 }}>
          Save Event ✓
        </div>
      </div>
    </div>
  )
}

function FeatureVisualSummary() {
  const items = [
    { cat: 'walk', color: 'var(--cat-walk)', label: 'Walks', count: 6 },
    { cat: 'vet', color: 'var(--cat-vet)', label: 'Vet visits', count: 2 },
    { cat: 'feeding', color: 'var(--cat-feeding)', label: 'Feedings', count: 3 },
    { cat: 'training', color: 'var(--cat-training)', label: 'Training', count: 3 },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text)', marginBottom: 4 }}>
        Weekly Summary
      </div>
      {items.map(it => (
        <div key={it.cat} style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'var(--surface)', border: '1px solid var(--border-light)',
          borderRadius: 10, padding: '10px 14px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: it.color }} />
            <span style={{ fontSize: 13, color: 'var(--text-2)' }}>{it.label}</span>
          </div>
          <span style={{
            fontSize: 13, fontWeight: 700, background: 'var(--bg-2)',
            padding: '2px 10px', borderRadius: 99, color: 'var(--text)'
          }}>{it.count}</span>
        </div>
      ))}
      <div style={{
        marginTop: 4, padding: '14px', background: 'var(--green-bg)',
        borderRadius: 10, border: '1px solid var(--green-bg-2)',
        textAlign: 'center', fontSize: 13, fontWeight: 600, color: 'var(--green)'
      }}>
        🐾 Your dog is ready for a great week!
      </div>
    </div>
  )
}

function Features() {
  const features = [
    {
      tag: 'Smart Calendar',
      tagStyle: { background: 'var(--green-bg)', color: 'var(--green)' },
      title: 'The full week, at a glance',
      desc: 'A beautiful time-based weekly grid that shows every event exactly where it belongs. No scrolling through lists — see the whole week in one view.',
      checks: [
        'Monday to Sunday in one screen',
        'Color-coded by activity type',
        'Today always highlighted',
        'Click any day to add events',
      ],
      visual: <FeatureVisualCalendar />,
      reverse: false,
    },
    {
      tag: 'Event Detail',
      tagStyle: { background: 'var(--blue-bg)', color: 'var(--blue)' },
      title: 'Every detail in one tap',
      desc: 'Set the time, category, location, notes and priority for each event. The modal is clean, fast, and designed for mobile too.',
      checks: [
        'Start & end time picker',
        'Walk, Vet, Feeding, Training categories',
        'Location and notes fields',
        'Priority levels (Low / Medium / High)',
      ],
      visual: <FeatureVisualModal />,
      reverse: true,
    },
    {
      tag: 'Weekly Insights',
      tagStyle: { background: 'var(--orange-bg)', color: 'var(--orange)' },
      title: 'Know what the week looks like',
      desc: 'The sidebar gives you a live summary of everything scheduled — walks, vet visits, feedings and training — plus upcoming events sorted by time.',
      checks: [
        'Count by category at a glance',
        'Upcoming events preview',
        'Friendly empty state messages',
        'Quick-add button always visible',
      ],
      visual: <FeatureVisualSummary />,
      reverse: false,
    },
  ]

  return (
    <section className="section" id="features" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-label">Features</div>
          <h2 className="section-title">Designed for the way you care</h2>
          <p className="section-subtitle">
            Every feature was built with one goal: make your dog's week feel easy.
          </p>
        </div>
        <div className="features-list">
          {features.map((f, i) => (
            <div key={i} className={`feature-row ${f.reverse ? 'reverse' : ''}`}>
              <div>
                <div className="feature-tag" style={f.tagStyle}>{f.tag}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-checks">
                  {f.checks.map(c => (
                    <div key={c} className="feature-check">
                      <div className="feature-check-dot"><CheckIcon /></div>
                      {c}
                    </div>
                  ))}
                </div>
              </div>
              <div className="feature-visual">
                {f.visual}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Testimonials ───────────────────────────────────────────────

function Testimonials() {
  const testimonials = [
    {
      text: "I used to forget Bruno's vet appointments constantly. With PawPlanner, I can see the whole week and I feel so much more in control. It's become part of my morning routine.",
      name: "Sarah M.",
      role: "Dog mom, 2 Golden Retrievers",
      avatar: "S",
      bg: "#4A7C59",
    },
    {
      text: "I walk 8 dogs a week and this app keeps me sane. The color coding is brilliant — I can see which dog needs a vet visit and which ones need extra training at a glance.",
      name: "Carlos R.",
      role: "Professional dog walker",
      avatar: "C",
      bg: "#5B81A6",
    },
    {
      text: "The design is gorgeous — it doesn't feel like a productivity app, it feels like something made for dog people. I actually enjoy opening it every morning with my coffee.",
      name: "Amelia K.",
      role: "Dog trainer & owner",
      avatar: "A",
      bg: "#C4855A",
    },
    {
      text: "My vet actually asked me how I keep track of everything so well. I showed them PawPlanner and now they recommend it to all their clients. That says it all.",
      name: "David P.",
      role: "Owner, 3 rescue dogs",
      avatar: "D",
      bg: "#7B6BA8",
    },
    {
      text: "My daughter and I share the dog care duties. We both add events and can see what the other has planned. Feels like we finally have a system that works.",
      name: "Rachel T.",
      role: "Family dog owner",
      avatar: "R",
      bg: "#8B7355",
    },
    {
      text: "I run a small doggy daycare and PawPlanner's weekly view helps me plan feeding times, naps and play sessions for 10+ dogs. Incredible for the price.",
      name: "Maria L.",
      role: "Doggy daycare owner",
      avatar: "M",
      bg: "#4A7C59",
    },
  ]

  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-header center">
          <div className="section-label">Testimonials</div>
          <h2 className="section-title">Loved by dog owners everywhere</h2>
          <p className="section-subtitle">
            From busy dog moms to professional walkers — PawPlanner fits everyone's routine.
          </p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map(t => (
            <div key={t.name} className="testimonial-card">
              <div className="testimonial-stars">
                {'★★★★★'.split('').map((_, i) => <StarIcon key={i} />)}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ background: t.bg }}>{t.avatar}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Pricing ────────────────────────────────────────────────────

function Pricing({ onStart }) {
  const [yearly, setYearly] = useState(false)

  const plans = [
    {
      name: 'Free',
      price: yearly ? '$0' : '$0',
      period: 'Forever free',
      popular: false,
      featured: false,
      cta: 'Start Free',
      features: [
        { text: 'Weekly calendar view', included: true },
        { text: 'Up to 20 events', included: true },
        { text: 'Walk, vet, feed, training', included: true },
        { text: 'Local storage sync', included: true },
        { text: 'Recurring schedules', included: false },
        { text: 'Multi-dog profiles', included: false },
        { text: 'Reminder system', included: false },
        { text: 'Cloud sync & backup', included: false },
      ],
    },
    {
      name: 'Premium',
      price: yearly ? '$49' : '$5.99',
      period: yearly ? '/ year (save 32%)' : '/ month',
      popular: true,
      featured: true,
      cta: 'Start 7-day trial',
      features: [
        { text: 'Everything in Free', included: true },
        { text: 'Unlimited events', included: true },
        { text: 'Recurring schedules', included: true },
        { text: 'Multi-dog profiles', included: true },
        { text: 'Reminder system', included: true },
        { text: 'Cloud sync & backup', included: true },
        { text: 'WhatsApp reminders', included: true },
        { text: 'Priority support', included: true },
      ],
    },
  ]

  return (
    <section className="section" id="pricing" style={{ background: 'var(--surface)' }}>
      <div className="container">
        <div className="section-header center">
          <div className="section-label">Pricing</div>
          <h2 className="section-title">Simple, honest pricing</h2>
          <p className="section-subtitle">
            Start free. Upgrade when you're ready. No surprises.
          </p>
          <div style={{ marginTop: 'var(--space-8)' }}>
            <div className="pricing-toggle">
              <button className={`pricing-toggle-btn ${!yearly ? 'active' : ''}`} onClick={() => setYearly(false)}>
                Monthly
              </button>
              <button className={`pricing-toggle-btn ${yearly ? 'active' : ''}`} onClick={() => setYearly(true)}>
                Yearly
                <span style={{
                  marginLeft: 6, background: 'var(--green)', color: 'white',
                  fontSize: 10, padding: '2px 6px', borderRadius: 99, fontWeight: 700
                }}>-32%</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pricing-grid">
          {plans.map(plan => (
            <div key={plan.name} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
              {plan.popular && <div className="pricing-popular">⭐ Most Popular</div>}
              <div className="pricing-plan-name">{plan.name}</div>
              <div className="pricing-price">{plan.price}</div>
              <div className="pricing-period">{plan.period}</div>
              <div className="pricing-divider" />
              <div className="pricing-features">
                {plan.features.map(f => (
                  <div key={f.text} className={`pricing-feature ${f.included ? '' : 'locked'}`}>
                    <span className="pricing-feature-icon">
                      {f.included ? '✓' : <LockIcon />}
                    </span>
                    {f.text}
                  </div>
                ))}
              </div>
              <button
                className={`btn ${plan.featured ? '' : 'btn-secondary'} btn-lg`}
                style={plan.featured ? {
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: '1.5px solid rgba(255,255,255,0.3)',
                  width: '100%',
                  justifyContent: 'center',
                } : { width: '100%', justifyContent: 'center' }}
                onClick={onStart}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
        <p style={{ textAlign: 'center', marginTop: 'var(--space-8)', fontSize: 13, color: 'var(--text-3)' }}>
          No credit card required for free plan. Cancel anytime.
        </p>
      </div>
    </section>
  )
}

// ── Final CTA ──────────────────────────────────────────────────

function FinalCTA({ onStart }) {
  return (
    <section className="section" style={{
      background: 'var(--green)',
      color: 'white',
      textAlign: 'center',
    }}>
      <div className="container">
        <div style={{ fontSize: 48, marginBottom: 'var(--space-5)' }}>🐾</div>
        <h2 style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(28px, 4vw, 48px)',
          fontWeight: 600,
          marginBottom: 'var(--space-4)',
          letterSpacing: '-0.02em',
        }}>
          Your dog's best week starts now
        </h2>
        <p style={{ fontSize: 18, opacity: 0.85, maxWidth: 480, margin: '0 auto var(--space-10)', lineHeight: 1.7 }}>
          Join thousands of dog owners who finally feel organized. Free forever. No setup required.
        </p>
        <button
          className="btn btn-lg"
          style={{
            background: 'white',
            color: 'var(--green)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
          }}
          onClick={onStart}
        >
          Plan My Week Free
          <ArrowRight />
        </button>
      </div>
    </section>
  )
}

// ── Footer ─────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="landing-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-logo">
              <div style={{
                width: 30, height: 30, background: 'var(--green)',
                borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <PawIcon size={16} color="white" />
              </div>
              <span className="footer-brand-name">PawPlanner</span>
            </div>
            <p className="footer-brand-desc">
              The premium weekly planner for dog owners and pet care professionals who care deeply.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
              {['Twitter', 'Instagram', 'LinkedIn'].map(s => (
                <span key={s} style={{ fontSize: 13, opacity: 0.6, cursor: 'pointer' }}>{s}</span>
              ))}
            </div>
          </div>
          {[
            {
              title: 'Product',
              links: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
            },
            {
              title: 'Company',
              links: ['About', 'Blog', 'Careers', 'Press'],
            },
            {
              title: 'Legal',
              links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
            },
          ].map(col => (
            <div key={col.title}>
              <div className="footer-col-title">{col.title}</div>
              <div className="footer-links">
                {col.links.map(l => <a key={l} href="#">{l}</a>)}
              </div>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2025 PawPlanner. All rights reserved.</span>
          <span>Made with 🐾 for dog lovers everywhere</span>
        </div>
      </div>
    </footer>
  )
}

// ── Landing Page ───────────────────────────────────────────────

export default function Landing() {
  const navigate = useNavigate()
  const onStart = () => navigate('/planner')

  return (
    <>
      <Navbar onStart={onStart} />
      <Hero onStart={onStart} />
      <StatsBar />
      <Benefits />
      <Features />
      <Testimonials />
      <Pricing onStart={onStart} />
      <FinalCTA onStart={onStart} />
      <Footer />
    </>
  )
}
