import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, animate, useInView, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaLinkedinIn, FaYoutube, FaInstagram, FaGithub } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'
import maxAmAuto from '../assets/images/max-am-auto.jpg'
import lionsTeam from '../assets/images/lions-team.jpg'
import rennMark from '../assets/logos/renn-mark-crimson.svg'
import lionsIcon from '../assets/logos/lions-icon-white.svg'
import ccbomIcon from '../assets/logos/ccbom-icon-red.png'

const workImages = { team: lionsTeam }
const logos = { renn: rennMark, lions: lionsIcon, ccbom: ccbomIcon }
const workLogoBg = { renn: 'bg-[#8B2F2F]', ccbom: 'bg-[#E62821]' }
const workLogoSize = { ccbom: 'w-5/6 !top-[36%]' }
const roleLogoFit = { lions: 'object-contain p-9' }

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  out: { opacity: 0, y: -20, transition: { duration: 0.3 } }
}

// Reveal a block once it scrolls into view
const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: 'easeOut' }
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
}

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 24 } }
}

// Icon that drifts and tilts while the page scrolls past it
function ScrollIcon({ children, distance = 24, tilt = 10, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [distance, -distance])
  const rotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-tilt, tilt])
  return (
    <motion.span ref={ref} style={{ y, rotate }} className={`inline-flex ${className}`}>
      {children}
    </motion.span>
  )
}

const socialIcons = { LinkedIn: FaLinkedinIn, YouTube: FaYoutube, Instagram: FaInstagram, GitHub: FaGithub }

function SectionTitle({ title, subtitle, center = true }) {
  return (
    <motion.header {...reveal} className={`mb-14 ${center ? 'text-center max-w-3xl mx-auto' : ''}`}>
      <h2 className="text-3xl md:text-5xl font-horizon uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-offwhite to-lightblue">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lightblue/70 text-lg">{subtitle}</p>}
    </motion.header>
  )
}

function PrimaryButton({ to, href, children }) {
  const cls = 'inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 rounded-full bg-orange text-navy font-bold text-sm tracking-wide hover:shadow-[0_10px_30px_-8px_rgba(242,100,25,0.7)] hover:-translate-y-0.5 transition-all duration-300'
  const icon = <span className="material-icons text-base">arrow_forward</span>
  if (to) return <Link to={to} className={cls}>{children}{icon}</Link>
  return <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cls}>{children}{icon}</a>
}

function GhostButton({ to, href, children }) {
  const cls = 'inline-flex items-center gap-2 whitespace-nowrap px-6 py-3 rounded-full border border-lightblue/30 text-offwhite font-semibold text-sm tracking-wide hover:border-orange hover:text-orange transition-colors duration-300'
  if (to) return <Link to={to} className={cls}>{children}</Link>
  return <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cls}>{children}</a>
}

/* 1. Hero with rotating text */
function Hero({ t, title }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % t.rotating.length), 2400)
    return () => clearInterval(id)
  }, [t.rotating.length])

  return (
    <section className="min-h-[calc(100svh-5rem)] flex flex-col justify-center items-center text-center px-6 relative">
      <motion.p
        className="uppercase tracking-[0.3em] text-xs md:text-sm text-lightblue/80 font-semibold mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {t.eyebrow}
      </motion.p>
      <motion.h1
        className="text-6xl md:text-8xl lg:text-9xl font-horizon uppercase text-transparent bg-clip-text bg-gradient-to-br from-offwhite via-offwhite to-lightblue drop-shadow-[0_12px_24px_rgba(5,14,28,0.55)] tracking-tighter"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: 'spring', bounce: 0.4 }}
      >
        {title}
      </motion.h1>

      <motion.div
        className="mt-6 text-xl md:text-3xl font-normal text-lightblue/80 tracking-wide flex flex-wrap justify-center items-baseline gap-x-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        <span>{t.prefix}</span>
        <span className="relative inline-flex h-[1.3em] overflow-hidden md:min-w-[12ch] md:justify-start">
          <AnimatePresence mode="wait">
            <motion.span
              key={t.rotating[index]}
              className="text-orange font-semibold whitespace-nowrap"
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {t.rotating[index]}
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.div>

      <motion.p
        className="mt-8 max-w-2xl text-offwhite/60 leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        {t.intro}
      </motion.p>

      <motion.div
        className="mt-10 flex flex-wrap gap-4 justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <PrimaryButton to="/portfolio">{t.ctaPrimary}</PrimaryButton>
        <GhostButton to="/about">{t.ctaSecondary}</GhostButton>
      </motion.div>

      <motion.a
        href="#focus"
        className="absolute bottom-8 inset-x-0 mx-auto w-fit flex flex-col items-center text-lightblue/50 hover:text-orange transition-colors text-xs font-semibold uppercase tracking-[0.3em]"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        {t.scroll}
        <span className="material-icons">expand_more</span>
      </motion.a>
    </section>
  )
}

/* 2. Four icon boxes */
function Focus({ items }) {
  return (
    <section id="focus" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {items.map((item) => (
          <motion.div
            key={item.title}
            variants={staggerItem}
            className="glass-card rounded-2xl p-7 border border-lightblue/10 group hover:border-orange/40 transition-colors duration-300"
            whileHover={{ y: -8 }}
          >
            <div className="w-16 h-16 rounded-full bg-navy border border-lightblue/20 shadow-lg flex items-center justify-center text-lightblue group-hover:bg-orange group-hover:text-navy group-hover:border-orange transition-colors duration-300">
              <ScrollIcon distance={10} tilt={15}><span className="material-icons text-3xl">{item.icon}</span></ScrollIcon>
            </div>
            <h3 className="mt-6 text-lg font-bold text-offwhite group-hover:text-orange transition-colors">{item.title}</h3>
            <p className="mt-2 text-sm text-offwhite/60 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* 3. Spotlight carousel */
function Spotlight({ t }) {
  const [index, setIndex] = useState(0)
  const count = t.slides.length
  const go = (dir) => setIndex((i) => (i + dir + count) % count)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6000)
    return () => clearInterval(id)
  }, [count, index])

  const slide = t.slides[index]

  return (
    <section className="max-w-7xl mx-auto px-6 pb-24">
      <motion.div {...reveal} className="glass-card rounded-3xl border border-lightblue/10 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        <div className="p-10 md:p-14 flex flex-col justify-between min-h-[360px]">
          <div>
            <p className="uppercase tracking-[0.3em] text-xs text-orange font-semibold">{t.eyebrow}</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-horizon uppercase text-offwhite">{t.title}</h2>
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="mt-8"
              >
                <h3 className="text-2xl font-bold text-lightblue">{slide.title}</h3>
                <p className="mt-3 text-offwhite/70 leading-relaxed max-w-md">{slide.desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex items-center justify-between gap-6 flex-wrap">
            <div className="flex items-center gap-3">
              <button onClick={() => go(-1)} aria-label="Previous" className="w-11 h-11 rounded-full border border-lightblue/30 flex items-center justify-center text-lightblue hover:border-orange hover:text-orange transition-colors">
                <span className="material-icons">chevron_left</span>
              </button>
              <button onClick={() => go(1)} aria-label="Next" className="w-11 h-11 rounded-full border border-lightblue/30 flex items-center justify-center text-lightblue hover:border-orange hover:text-orange transition-colors">
                <span className="material-icons">chevron_right</span>
              </button>
              <div className="flex gap-2 ml-2">
                {t.slides.map((_, i) => (
                  <button key={i} onClick={() => setIndex(i)} aria-label={`Slide ${i + 1}`} className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-orange' : 'w-3 bg-lightblue/30'}`} />
                ))}
              </div>
            </div>
            <a href={t.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-orange hover:text-offwhite transition-colors">
              {t.cta}
              <span className="material-icons text-base">arrow_outward</span>
            </a>
          </div>
        </div>
        <div className="relative min-h-[280px] bg-gradient-to-br from-orange/25 via-navy to-lightblue/10 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 8 }}
              transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
              className="relative w-40 h-40 md:w-52 md:h-52 rounded-3xl glass-card border border-orange/30 flex items-center justify-center shadow-[0_0_60px_rgba(242,100,25,0.25)]"
            >
              <ScrollIcon distance={30} tilt={12}><span className="material-icons text-orange" style={{ fontSize: '5rem' }}>{slide.icon}</span></ScrollIcon>
            </motion.div>
          </AnimatePresence>
          <span className="absolute bottom-6 right-8 font-horizon text-6xl text-offwhite/5">0{index + 1}</span>
        </div>
      </motion.div>
    </section>
  )
}

/* 4. Featured works with filter */
function Works({ t }) {
  const [filter, setFilter] = useState('all')
  const items = t.items.filter((i) => filter === 'all' || i.cat === filter)

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <SectionTitle title={t.title} subtitle={t.subtitle} />
      <motion.div {...reveal} className="flex flex-wrap justify-center gap-3 mb-12">
        {t.filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold transition-colors border ${filter === f.key ? 'bg-orange text-navy border-orange' : 'border-lightblue/20 text-offwhite/70 hover:text-orange hover:border-orange/50'}`}
          >
            {f.label}
          </button>
        ))}
      </motion.div>
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {items.map((item) => {
            const Card = item.link ? motion.a : motion.div
            const linkProps = item.link ? { href: item.link, target: '_blank', rel: 'noreferrer' } : {}
            return (
              <Card
                key={item.title}
                layout
                {...linkProps}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`group relative aspect-[4/5] rounded-2xl overflow-hidden border border-lightblue/10 glass-card flex flex-col justify-end p-6 ${item.link ? 'cursor-pointer' : 'cursor-default'}`}
              >
                {workImages[item.img] ? (
                  <>
                    <img src={workImages[item.img]} alt="" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-eased-navy"></div>
                    {logos[item.logo] && <img src={logos[item.logo]} alt="" className="absolute z-10 top-5 left-5 h-12 w-auto drop-shadow-lg" />}
                  </>
                ) : item.logo === 'md' ? (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-lightblue/15 via-navy to-orange/15"></div>
                    <span aria-hidden="true" className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 font-horizon font-bold tracking-widest text-offwhite text-6xl group-hover:scale-110 transition-transform duration-700">MD<span className="text-orange">.</span></span>
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-eased-navy"></div>
                  </>
                ) : logos[item.logo] ? (
                  <>
                    <div className={`absolute inset-0 ${workLogoBg[item.logo] || 'bg-gradient-to-br from-lightblue/15 via-navy to-orange/15'}`}></div>
                    <img src={logos[item.logo]} alt="" className={`absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 ${workLogoSize[item.logo] || 'w-4/5'} group-hover:scale-110 transition-transform duration-700`} />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-eased-navy"></div>
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-lightblue/15 via-navy to-orange/15 group-hover:scale-110 transition-transform duration-700"></div>
                )}
                {!item.img && !item.logo && <span className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <ScrollIcon distance={40} tilt={10}>
                    <span className="material-icons text-lightblue/30 group-hover:text-orange/70 transition-colors duration-500" style={{ fontSize: '6rem' }}>{item.icon}</span>
                  </ScrollIcon>
                </span>}
                <div className="relative z-10">
                  <h3 className="text-base font-horizon uppercase text-offwhite group-hover:text-orange transition-colors">{item.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="bg-lightblue text-navy text-xs font-bold px-2 py-0.5 rounded">{tag}</span>
                    ))}
                  </div>
                </div>
                {item.link && <span className="material-icons absolute top-5 right-5 text-lightblue/60 group-hover:text-orange transition-colors">arrow_outward</span>}
              </Card>
            )
          })}
        </AnimatePresence>
      </motion.div>
      <motion.div {...reveal} className="mt-12 text-center">
        <GhostButton to="/portfolio">{t.all}</GhostButton>
      </motion.div>
    </section>
  )
}

/* 5. Image + text showcase */
function Showcase({ t }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <motion.div {...reveal} className="relative mx-auto">
          <div className="absolute -inset-6 bg-orange/20 blur-[80px] rounded-full"></div>
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-[2.5rem] overflow-hidden border-2 border-orange/40 rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl">
            <img src={maxAmAuto} alt="Max Damm mit dem Rennwagen des Lions Racing Teams am Hockenheimring" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-6 glass-card border border-lightblue/20 rounded-2xl px-5 py-3 flex items-center gap-3">
            <span className="material-icons text-orange">sports_motorsports</span>
            <span className="text-sm font-semibold">Lions Racing Team</span>
          </div>
        </motion.div>
        <motion.div {...reveal}>
          <h2 className="text-3xl md:text-5xl font-horizon uppercase tracking-tight text-offwhite leading-tight">{t.title}</h2>
          <p className="mt-6 text-offwhite/70 leading-relaxed text-lg">{t.desc}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <PrimaryButton to="/about">{t.ctaPrimary}</PrimaryButton>
            <GhostButton to="/portfolio">{t.ctaSecondary}</GhostButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* 6. Six skill boxes on a lighter band */
function Skills({ t }) {
  return (
    <section className="py-24 bg-lightblue/[0.04] border-y border-lightblue/10">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title={t.title} />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {t.items.map((item) => (
            <motion.div key={item.title} variants={staggerItem} className="flex gap-5 group">
              <ScrollIcon distance={14} tilt={18} className="shrink-0 self-start"><span className="material-icons text-4xl text-lightblue group-hover:text-orange transition-colors">{item.icon}</span></ScrollIcon>
              <div>
                <h3 className="text-lg font-bold text-offwhite">{item.title}</h3>
                <p className="mt-2 text-sm text-offwhite/60 leading-relaxed">{item.desc}</p>
                <Link to="/about" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-orange/80 hover:text-orange">
                  {t.more}
                  <span className="material-icons text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* 7. Roles (the template's team section) */
function Roles({ t }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <SectionTitle title={t.title} subtitle={t.subtitle} />
      <motion.div
        className="flex flex-wrap justify-center gap-x-8 gap-y-12"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {t.items.map((item) => (
          <motion.div key={item.role + item.org} variants={staggerItem} className="text-center group w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] xl:w-[calc(20%-1.6rem)]">
            <div className="relative mx-auto w-40 h-40 rounded-full p-1 border-2 border-lightblue/20 group-hover:border-orange transition-colors duration-300">
              <div className="w-full h-full rounded-full glass-card flex items-center justify-center overflow-hidden">
                {logos[item.logo] ? (
                  <img src={logos[item.logo]} alt={item.org} className={`w-full h-full ${roleLogoFit[item.logo] || 'object-cover'} group-hover:scale-110 transition-transform duration-300`} />
                ) : (
                  <ScrollIcon distance={16} tilt={14}><span className="material-icons text-lightblue group-hover:text-orange group-hover:scale-110 transition-all duration-300" style={{ fontSize: '4rem' }}>{item.icon}</span></ScrollIcon>
                )}
              </div>
            </div>
            <h3 className="mt-6 text-lg font-bold text-offwhite px-4">{item.role}</h3>
            <p className="mt-1 text-sm font-semibold text-lightblue tracking-wide">{item.org}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

/* 8. Quote (the template's testimonials) */
function Quote({ t }) {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-orange/10 via-navy to-lightblue/10"></div>
      <motion.div {...reveal} className="relative max-w-4xl mx-auto px-6 text-center">
        <p className="uppercase tracking-[0.3em] text-xs text-orange font-semibold">{t.eyebrow}</p>
        <blockquote className="mt-8 text-2xl md:text-4xl font-normal italic text-offwhite leading-snug">
          <span aria-hidden="true" className="relative inline-block w-0 -translate-x-[0.45em] text-orange">“</span>{t.text}<span aria-hidden="true" className="text-orange">”</span>
        </blockquote>
        <p className="mt-6 text-lightblue/70">{t.translation}</p>
      </motion.div>
    </section>
  )
}

/* 9. Counters */
function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setDisplay(Math.round(v)) })
    return () => controls.stop()
  }, [inView, value])
  return <span ref={ref}>{display}</span>
}

function Stats({ items }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 border-b border-lightblue/10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
        {items.map((item) => (
          <motion.div key={item.label} {...reveal} className="text-center">
            <div className="text-5xl md:text-6xl font-horizon tabular-nums text-transparent bg-clip-text bg-gradient-to-br from-orange to-lightblue">
              <Counter value={item.value} />{item.suffix}
            </div>
            <p className="mt-3 text-sm uppercase tracking-widest text-offwhite/60 font-semibold">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* 10. Follow cards (the template's latest posts) */
function Follow({ t }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <SectionTitle title={t.title} subtitle={t.subtitle} />
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {t.items.map((item) => {
          const Icon = socialIcons[item.platform]
          return (
            <motion.a
              key={item.platform}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              variants={staggerItem}
              whileHover={{ y: -8 }}
              className="glass-card rounded-2xl border border-lightblue/10 overflow-hidden group hover:border-orange/40 transition-colors"
            >
              <div className="h-40 bg-gradient-to-br from-lightblue/15 to-orange/10 flex items-center justify-center">
                <ScrollIcon distance={22} tilt={12}><Icon className="text-6xl text-lightblue/50 group-hover:text-orange group-hover:scale-110 transition-all duration-300" /></ScrollIcon>
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-orange font-semibold">{item.handle}</p>
                <h3 className="mt-2 text-xl font-bold text-offwhite">{item.platform}</h3>
                <p className="mt-2 text-sm text-offwhite/60">{item.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-lightblue group-hover:text-orange transition-colors">
                  {t.open}
                  <span className="material-icons text-base">arrow_outward</span>
                </span>
              </div>
            </motion.a>
          )
        })}
      </motion.div>
    </section>
  )
}

/* 11. Call to action */
function Cta({ t }) {
  return (
    <section className="max-w-7xl mx-auto px-6 pb-24">
      <motion.div {...reveal} className="relative rounded-3xl overflow-hidden border border-orange/30 px-8 py-14 md:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="absolute inset-0 bg-gradient-to-r from-orange/25 via-navy to-navy"></div>
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-lightblue/10 rounded-full blur-[80px]"></div>
        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-horizon uppercase text-offwhite">{t.title}</h2>
          <p className="mt-3 text-offwhite/70">{t.desc}</p>
          <a href={`mailto:${t.mail}`} className="mt-2 inline-block text-lightblue hover:text-orange transition-colors font-semibold">{t.mail}</a>
        </div>
        <div className="relative flex flex-wrap gap-4">
          <PrimaryButton href={`mailto:${t.mail}`}>{t.primary}</PrimaryButton>
          <GhostButton href="https://linkedin.com/in/maxmdamm">{t.secondary}</GhostButton>
        </div>
      </motion.div>
    </section>
  )
}

export default function Home() {
  const { language } = useLanguage()
  const t = translations[language].home

  return (
    <motion.div initial="initial" animate="in" exit="out" variants={pageVariants}>
      <Hero t={t.hero} title={t.title} />
      <Focus items={t.focus} />
      <Spotlight t={t.spotlight} />
      <Works t={t.works} />
      <Showcase t={t.showcase} />
      <Skills t={t.skills} />
      <Roles t={t.roles} />
      <Quote t={t.quote} />
      <Stats items={t.stats} />
      <Follow t={t.follow} />
      <Cta t={t.cta} />
    </motion.div>
  )
}
