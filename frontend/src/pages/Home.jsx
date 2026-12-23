import { useCallback, useEffect, useRef, useState } from 'react'
import { Shine } from './NewsPage'
import useAutoRefresh from '../hooks/useAutoRefresh'
import { Link } from 'react-router-dom'
import { fetchPosts } from '../api/newsApi'
import logo from '../assets/logo/LAG_WhiteRed_Logo.png'
import logoColor from '../assets/logo/LAG_Color_Logo.png'
import mitsubishi from '../assets/brand/mitsubishi.png'
import suzuki from '../assets/brand/suzuki.png'
import chevrolet from '../assets/brand/chevrolet.png'
import ford from '../assets/brand/ford.png'
import foton from '../assets/brand/foton.png'
import chery from '../assets/brand/Chery-260x139.png'
import hyundai from '../assets/brand/hyundai.png'
import kia from '../assets/brand/kia.png'
import mazda from '../assets/brand/mazda.png'
import bmw from '../assets/brand/bmw.png'
import changhe from '../assets/brand/changhe.png'
import jetour from '../assets/brand/jetour-home.png'
import fuso from '../assets/brand/fuso.png'
import haima from '../assets/brand/haima.png'
import jeep from '../assets/brand/jeep.png'
import mini from '../assets/brand/mini.png'
import peugeot from '../assets/brand/peugeot.png'
import Lynk from '../assets/brand/Lynk.png'
import volkswagen from '../assets/brand/volkswagen.png'
import geely from '../assets/brand/Geely.png'
import harley from '../assets/brand/HarleyDavidson.png'
import bmw_motorrad from '../assets/brand/BMW_Motorrad.png'
import vespa from '../assets/brand/Vespa.png'
import triumph from '../assets/brand/triumph.png'
import aprilia from '../assets/brand/a-m.png'
import peugeot_motor from '../assets/brand/peugeot-motor.png'
import cf_moto from '../assets/brand/cf-moto.png'
import ape from '../assets/brand/piaggio.png'
import omoda from "../assets/omoda/omoda.png";
import icaur from "../assets/icaur/icaur.png";
import baic from "../assets/baic/Baic.png";

import carmix from '../assets/partners/carmix.png'
import cg_partners from '../assets/partners/cg-partners.jpg'
import las_partners from '../assets/partners/las-partners.png'
import bg_partners from '../assets/partners/cw-service-auto-partners-bg-1.jpg'

import banner1 from '../assets/banners/45thAnniversary_Banner1902x609_1-min.jpg'
import banner01 from '../assets/banners/50Years LausGroup_.png'
import banner02 from '../assets/banners/50Years LausGroup_1.png'
import banner03 from '../assets/banners/Hero-Hyundai.jpg'
import banner04 from '../assets/banners/HERO-JETOUR.jpg'
import banner005 from '../assets/banners/Hero-ford.png'
import banner06 from '../assets/banners/hero-carworld.jpg'
import banner07 from '../assets/banners/HERO-Suzuki.jpg'
import banner08 from '../assets/banners/Hero-Kia.jpg'
import banner2 from '../assets/banners/CW_Banner.jpg'
import banner3 from '../assets/banners/Geely.jpg'
import banner4 from '../assets/banners/MAZDA.jpg'
import banner5 from '../assets/banners/LAUSFORD.jpg'
import banner6 from '../assets/banners/JETOUR.jpg'
import banner7 from '../assets/banners/chev.jpg'
import banner8 from '../assets/banners/1-Suzuki.jpg'
import banner9 from '../assets/banners/Carworld.jpg'
import banner10 from '../assets/banners/MOTORRAD_WEBSITE_BANNER.jpg'
import banner11 from '../assets/banners/Harley-D.jpg'
import banner12 from '../assets/banners/Triumph-Banner.jpg'
import Reveal from '../components/Reveal'
import DpoCarousel from '../components/DpoCarousel'
import { isBrandActive } from '../config/brands'

/* ---------- PHOTO PLACEHOLDER ---------- */
function Photo({ src, alt = '', label = 'Photo', size, className = '', fit = 'cover', children }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
      />
    )
  }
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-1 border-2 border-dashed border-neutral-400 bg-neutral-300/70 p-1 text-center text-neutral-500 ${className}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="1.8" />
        <path d="M21 16l-5-5-8 9" />
      </svg>
      <span className="text-[11px] leading-tight font-semibold">{label}</span>
      {size && <span className="text-[10px] leading-tight opacity-70">{size}</span>}
      {children}
    </div>
  )
}

/* ---------- BANNERS: the carousel shows them in this order ---------- */
const banners = [
  banner01, banner2, banner03, banner4, banner005, banner04,
  banner08, banner07, banner06, banner10, banner11, banner12,
]

const fitWhole = new Set([banner005, banner03, banner04, banner06, banner07, banner08])
const FIT_ZOOM = 1.0

const cars = [
  { name: 'Mitsubishi Motors', src: mitsubishi }, { name: 'Suzuki', src: suzuki }, { name: 'Chevrolet', src: chevrolet },
  { name: 'Ford', src: ford }, { name: 'Foton', src: foton },
  { name: 'Chery', src: chery }, { name: 'Hyundai', src: hyundai }, { name: 'Kia', src: kia },
  { name: 'Mazda', src: mazda }, { name: 'BMW', src: bmw }, { name: 'Changhe', src: changhe, brand: 'changhe' },
  { name: 'Jetour', src: jetour }, { name: 'Fuso', src: fuso }, 
  { name: 'Haima', src: haima, brand: 'haima' },
  //{ name: 'Jeep', src: jeep }, 
  { name: 'MINI', src: mini }, 
  //{ name: 'Peugeot', src: peugeot },
  { name: 'Lynk & Co', src: Lynk }, 
  { name: 'Geely', src: geely, brand: 'geely' },
  { name: 'Omoda and Jaecoo ', src: omoda }, 
  { name: 'icaur', src: icaur },
  { name: 'BAIC', src: baic, invert: true, small: true }, 
]

const bikes = [
  { name: 'Harley-Davidson', src: harley }, { name: 'BMW Motorrad', src: bmw_motorrad }, { name: 'Vespa', src: vespa },
  { name: 'Triumph', src: triumph }, { name: 'Aprilia / Moto Guzzi', src: aprilia },
  { name: 'Peugeot Motocycles', src: peugeot_motor }, { name: 'CFMOTO', src: cf_moto }, { name: 'Piaggio Ape', src: ape },
]

const videoId = 'SlZxLW1_GfQ' // YouTube video ID (from https://youtu.be/SlZxLW1_GfQ)
const partnersBackground = bg_partners // e.g. a garage photo

const partners = [
  { name: 'Carmix', src: carmix, text: 'Check out affordable pre-owned vehicles' },
  {
    name: 'Corporate Guarantee',
    src: cg_partners,
    text: 'Provides non-life insurance such as motor, fire, personal accident, casualty, marine and bond requirements',
    cta: 'VISIT CGIC',
    href: 'https://corporateguarantee.com.ph/',
  },
  { name: 'Laus Auto Services', src: las_partners, text: 'We offer quality parts and comprehensive service for your satisfaction.' },
]

const sortByName = (list) =>
  [...list].sort((a, b) => a.name.trim().localeCompare(b.name.trim(), 'en', { sensitivity: 'base' }))

// checked at render time, so the date is evaluated when the page loads
const visibleCars = () => cars.filter((c) => !c.brand || isBrandActive(c.brand))

const container = 'mx-auto w-[92%] max-w-[1180px]'

/* ---------- HERO / BANNER CAROUSEL ----------
   - Slides move side by side (true carousel, infinite loop)
   - Autoplay every 5s, keeps running on hover; pauses only while dragging / when tab is hidden
   - Swipe or mouse-drag to change slides
   - Arrow keys work when the carousel is focused
   - Arrows, thumbnails (md+) and dots (mobile)
   - Respects "reduce motion"
*/
const AUTOPLAY_MS = 5000
const SLIDE_MS = 700

function Hero() {
  const total = banners.length

  // track has a clone of the last slide in front and the first slide at the end
  // so wrapping around slides smoothly instead of rewinding.
  // position 1 = first real slide.
  const [pos, setPos] = useState(1)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)

  const startX = useRef(0)
  const width = useRef(1)
  const wrapRef = useRef(null)
  const locked = useRef(false)

  const slides = [banners[total - 1], ...banners, banners[0]]
  const active = (pos - 1 + total) % total 

  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const duration = reduceMotion ? 0 : SLIDE_MS

  const move = (d) => {
    if (locked.current) return
    locked.current = true
    setAnimate(true)
    setPos((p) => p + d)
    setTimeout(() => (locked.current = false), duration || 0)
  }

  const goTo = (idx) => {
    if (locked.current || idx === active) return
    locked.current = true
    setAnimate(true)
    setPos(idx + 1)
    setTimeout(() => (locked.current = false), duration || 0)
  }

  // after sliding onto a clone, jump (without animation) to the real slide
  const onTransitionEnd = () => {
    if (pos === 0) {
      setAnimate(false)
      setPos(total)
    } else if (pos === total + 1) {
      setAnimate(false)
      setPos(1)
    }
  }

  // re-enable animation right after an instant jump
  useEffect(() => {
    if (animate) return
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
    return () => cancelAnimationFrame(id)
  }, [animate])

  // reduced motion has no transitionend, so handle the jump directly
  useEffect(() => {
    if (duration === 0) onTransitionEnd()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos])

  // autoplay
  useEffect(() => {
    if (paused || dragging || total < 2) return
    const t = setInterval(() => move(1), AUTOPLAY_MS)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, dragging, total])

  // pause when the browser tab is hidden
  useEffect(() => {
    const onVis = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  /* ----- swipe / drag ----- */
  const onPointerDown = (e) => {
    if (e.target.closest('button')) return
    startX.current = e.clientX
    width.current = wrapRef.current?.offsetWidth || 1
    setDragging(true)
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!dragging) return
    setDragX(e.clientX - startX.current)
  }
  const endDrag = () => {
    if (!dragging) return
    const threshold = width.current * 0.15
    const dx = dragX
    setDragging(false)
    setDragX(0)
    if (dx > threshold) move(-1)
    else if (dx < -threshold) move(1)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') move(-1)
    if (e.key === 'ArrowRight') move(1)
  }

  const dragPercent = dragging ? (dragX / width.current) * 100 : 0

  return (
    <section
      ref={wrapRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured banners"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className="relative aspect-[1351/433] max-h-[520px] w-full touch-pan-y overflow-hidden bg-neutral-200 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-lag-red"
    >
      {/* sliding track */}
      <div
        onTransitionEnd={onTransitionEnd}
        className={`flex h-full ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{
          transform: `translateX(calc(${-pos * 100}% + ${dragPercent}%))`,
          transition: animate && !dragging && duration ? `transform ${duration}ms cubic-bezier(.65,0,.35,1)` : 'none',
        }}
      >
        {slides.map((src, idx) => {
          const realIdx = (idx - 1 + total) % total
          const isClone = idx === 0 || idx === slides.length - 1
          return (
            <div
              key={`${idx}-${src}`}
              className="relative h-full w-full shrink-0 grow-0 basis-full overflow-hidden"
              role="group"
              aria-roledescription="slide"
              aria-label={`${realIdx + 1} of ${total}`}
              aria-hidden={isClone || realIdx !== active}
            >
              {/* blurred, darkened copy fills the empty space beside a banner that is shown whole */}
              {fitWhole.has(src) && (
                <>
                  <img
                    src={src}
                    alt=""
                    aria-hidden
                    draggable="false"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-xl"
                  />
                  <div aria-hidden className="absolute inset-0 bg-black/60" />
                </>
              )}
              <img
                src={src}
                alt={isClone ? '' : `Banner ${realIdx + 1}`}
                loading={realIdx === 0 && !isClone ? 'eager' : 'lazy'}
                draggable="false"
                className={`relative h-full w-full ${fitWhole.has(src) ? 'object-contain' : 'object-cover'}`}
                style={fitWhole.has(src) ? { transform: `scale(${FIT_ZOOM})` } : undefined}
              />
            </div>
          )
        })}
      </div>

      {/* arrows */}
      {total > 1 && (
        <>
          <button
            onClick={() => move(-1)}
            aria-label="Previous banner"
            className="absolute top-1/2 left-3 z-10 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/30 text-xl text-white backdrop-blur-sm transition hover:scale-110 hover:bg-lag-red"
          >
            ❮
          </button>
          <button
            onClick={() => move(1)}
            aria-label="Next banner"
            className="absolute top-1/2 right-3 z-10 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/30 text-xl text-white backdrop-blur-sm transition hover:scale-110 hover:bg-lag-red"
          >
            ❯
          </button>
        </>
      )}

      {/* thumbnails (tablet and desktop) */}
      <div className="absolute bottom-0 left-1/2 z-10 hidden -translate-x-1/2 gap-1 md:flex">
        {banners.map((src, idx) => (
          <button
            key={src}
            onClick={() => goTo(idx)}
            aria-label={`Go to banner ${idx + 1}`}
            aria-current={idx === active}
            className={`h-12 w-[52px] cursor-pointer overflow-hidden border-2 transition duration-200 hover:-translate-y-1 hover:opacity-100 ${idx === active ? '-translate-y-1 border-white opacity-100' : 'border-neutral-500 opacity-70'
              }`}
          >
            <img src={src} alt="" draggable="false" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* dots (mobile) */}
      <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 md:hidden">
        {banners.map((src, idx) => (
          <button
            key={src}
            onClick={() => goTo(idx)}
            aria-label={`Go to banner ${idx + 1}`}
            aria-current={idx === active}
            className={`h-1.5 rounded-full transition-all duration-300 ${idx === active ? 'w-5 bg-lag-red' : 'w-1.5 bg-white/70'}`}
          />
        ))}
      </div>

      {total > 1 && !reduceMotion && (
        <div className="absolute top-0 left-0 z-10 h-[3px] w-full bg-black/10">
          <div
            key={`${pos}-${paused}`}
            className="h-full bg-lag-red"
            style={{
              width: paused ? '0%' : '100%',
              transition: paused ? 'none' : `width ${AUTOPLAY_MS}ms linear`,
              animation: paused ? 'none' : undefined,
            }}
            ref={(el) => {
              if (!el || paused) return
              el.style.width = '0%'
              requestAnimationFrame(() => requestAnimationFrame(() => (el.style.width = '100%')))
            }}
          />
        </div>
      )}
    </section>
  )
}

function LogoShine({ delay = 0 }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent motion-reduce:hidden"
      style={{ animation: 'logo-shine 4.5s ease-in-out infinite', animationDelay: `${delay}s` }}
    />
  )
}

function BrandGroup({ title, items }) {
  return (
    <div className="mb-14 last:mb-0">
      
       <Reveal direction="up">
        <div className="mb-8 flex items-center gap-4">
          <span className="h-px flex-1 bg-neutral-600/40" />
          <h2 className="flex shrink-0 items-center gap-2.5 text-sm font-bold tracking-[0.25em] text-[#111] uppercase">
            <span className="h-2 w-2 rounded-full bg-lag-red" />
            {title}
          </h2>
          <span className="h-px flex-1 bg-neutral-600/40" />
        </div>
      </Reveal>

      {/* 3 per row on mobile, 5 per row on tablet and desktop */}
      <div className="flex flex-wrap justify-center gap-3 md:gap-5">
        {items.map((b, idx) => (
          <Reveal
            key={b.name}
            direction="zoom"
            delay={(idx % 5) * 70}
            className="w-[calc((100%-1.5rem)/3)] md:w-[calc((100%-5rem)/5)]"
          >
            <div
              role="img"
              aria-label={b.name}
              className={`relative flex h-[96px] items-center justify-center overflow-hidden p-1.5 md:h-[130px] md:p-2 ${b.small ? 'px-6 md:px-10' : ''}`}
            >
              <Photo
                src={b.src}
                alt={b.name}
                label={`LOGO – ${b.name}`}
                fit="contain"
                className={b.invert ? 'brightness-0' : ''}
              />
              <LogoShine delay={idx * 0.35} />
            </div>

          </Reveal>
        ))}
      </div>
    </div>
  )
}

function Brands() {
  return (
    <section className="bg-neutral-400 pt-12 pb-[70px]">
      <div className={container}>
        <BrandGroup title="Automobiles" items={sortByName(visibleCars())} />
        <BrandGroup title="Motorcycles" items={sortByName(bikes)} />
      </div>
    </section>
  )
}

const titleStyle = 'font-semibold tracking-tight text-[#111]'
const plain = (s) => (s || '').replace(/<[^>]*>/g, '')
const postLink = (n) => (n.post_name ? `/${n.post_name}` : `/news?post=${n.post_id}`)
const shorten = (s, n = 115) => {
  const t = plain(s).replace(/\s*\[…\]\s*$/, '').trim()
  return t.length > n ? `${t.slice(0, n).trimEnd()} […]` : t
}
const formatDate = (s) =>
  s ? new Date(s.replace(' ', 'T')).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''

function VideoPlayer({ id, title = 'LausAutoGroup video' }) {
  const [playing, setPlaying] = useState(false)

  // phone: normal 16:9 box. desktop: grows to fill the height the row gives the card
  const box =
    'relative w-full overflow-hidden bg-black aspect-video lg:aspect-auto lg:min-h-[210px] lg:flex-1'

  if (playing) {
    return (
      <div className={box}>
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      className={`group cursor-pointer ${box}`}
    >
      <div className="absolute inset-0">
        <Photo src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt={title} label="VIDEO THUMBNAIL" size="372 x 210 px" />
      </div>
      <div className="absolute top-1/2 left-1/2 h-12 w-[68px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-red-600 transition group-hover:scale-115">
        <div className="absolute top-3.5 left-[27px] h-0 w-0 border-y-[10px] border-l-[18px] border-y-transparent border-l-white" />
      </div>
    </button>
  )
}

/* header used by all three cards: title + red accent + "View all" link */
function ColumnHead({ title, text, to, href }) {
  const cls = 'group/more inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-lag-red'
  const arrow = (
    <svg className="transition-transform duration-300 group-hover/more:translate-x-1" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
  return (
    <div className="mb-5">
      <div className="relative flex items-end justify-between gap-3 border-b border-neutral-200 pb-3">
        <h2 className={`${titleStyle} text-[24px] leading-none`}>{title}</h2>
        {to && (
          <Link to={to} className={cls}>View all {arrow}</Link>
        )}
        {!to && href && (
          <a href={href} target="_blank" rel="noreferrer" className={cls}>View all {arrow}</a>
        )}
        <span className="absolute -bottom-px left-0 h-[3px] w-14 bg-lag-red" />
      </div>
      <p className="mt-3 text-sm leading-6 text-neutral-500">{text}</p>
    </div>
  )
}

const cardClass =
  'flex h-full flex-col bg-white p-5 shadow-[0_6px_24px_-10px_rgba(0,0,0,0.2)] ring-1 ring-black/5 transition duration-300 hover:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.28)]'

function Highlights() {
  const [news, setNews] = useState([])
  const [newsState, setNewsState] = useState('loading') // loading | ok | error

  // the 3 newest published posts
  const loadNews = useCallback(() => {
    fetchPosts({ page: 1, limit: 20 })
      .then((res) => {
        setNews(res.data.filter((p) => isBrandActive(p.post_category)).slice(0, 3))
        setNewsState('ok')
      })
      .catch(() => setNewsState((s) => (s === 'ok' ? 'ok' : 'error'))) // keep showing the old news if a refresh fails
  }, [])

  useEffect(() => { loadNews() }, [loadNews])
  useAutoRefresh(loadNews)

  // latest posts with a hero image, shown as the special offer banner (rotates every 4 seconds)
  const [offers, setOffers] = useState([])
  const [offerIdx, setOfferIdx] = useState(0)

  const loadOffers = useCallback(() => {
    fetchPosts({ page: 1, limit: 30 })
      .then((res) => setOffers(res.data.filter((p) => p.hero_image_link && isBrandActive(p.post_category)).slice(0, 6)))
      .catch(() => { /* keep what is shown */ })
  }, [])

  useEffect(() => { loadOffers() }, [loadOffers])
  useAutoRefresh(loadOffers)

  useEffect(() => {
    if (offers.length < 2) return
    const t = setInterval(() => setOfferIdx((i) => (i + 1) % offers.length), 4000)
    return () => clearInterval(t)
  }, [offers.length, offerIdx])

  const current = offers[offerIdx]

  return (
    <section className="bg-[#fcfcfc] py-14 md:py-20">
      <div className={`${container} grid items-stretch gap-6 lg:grid-cols-3 lg:gap-7`}>
        {/* ---------- NEWS ---------- */}
        <Reveal direction="right" className="h-full">
          <div className={cardClass}>
            <ColumnHead title="NEWS" text="Check out the latest news from the LausAutoGroup." to="/news" />

            {newsState === 'loading' && <p className="text-sm text-neutral-400">Loading news…</p>}
            {newsState === 'error' && <p className="text-sm text-neutral-400">News is unavailable right now.</p>}
            {newsState === 'ok' && news.length === 0 && <p className="text-sm text-neutral-400">No news yet.</p>}

            <div className="divide-y divide-neutral-100">
              {news.map((n, idx) => (
                <Reveal as="article" key={n.post_id} direction="up" delay={idx * 120} className="group grid grid-cols-[120px_1fr] gap-4 py-4 first:pt-0 last:pb-0">
                  <Link to={`/news?post=${n.post_id}`} className="relative block h-[84px] self-start overflow-hidden bg-neutral-100">
                    <Photo src={n.hero_image_link} alt={n.post_title} label={`NEWS ${idx + 1}`} size="230 x 170" className="transition duration-500 group-hover:scale-110" />
                    <span className="absolute inset-y-0 right-0 w-[3px] bg-lag-red" />
                  </Link>
                  <div className="min-w-0">
                    <h4 className={`${titleStyle} line-clamp-2 text-[15px] leading-snug transition-colors group-hover:text-lag-red`}>
                      <Link to={`/news?post=${n.post_id}`}>{n.post_title}</Link>
                    </h4>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-400">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      {formatDate(n.post_date)}
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-5 text-neutral-500">{shorten(n.post_excerpt, 90)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ---------- SPECIAL OFFERS ---------- */}
        <Reveal direction="up" delay={150} className="h-full">
          <div className={cardClass}>
            <ColumnHead title="SPECIAL OFFERS" text="Check out new car deals and special offers at a dealer near you." to="/special-offers" />

            {/* the image area grows to fill the card, so it lines up with the news column */}
            <div className="group relative min-h-[252px] flex-1 overflow-hidden bg-neutral-900">
              {offers.length === 0 ? (
                <Photo src={null} label="SPECIAL OFFER BANNER" size="380 x 252 px" />
              ) : (
                <>
                  {offers.map((p, i) => (
                    <div key={p.post_id} className={`absolute inset-0 transition-opacity duration-700 ${i === offerIdx ? 'opacity-100' : 'opacity-0'}`}>
                      {/* blurred copy fills the empty space around the banner */}
                      <img src={p.hero_image_link} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
                      <img src={p.hero_image_link} alt={p.post_title} className="relative h-full w-full object-contain" />
                    </div>
                  ))}

                  <Link to="/special-offers" aria-label="See all special offers" className="absolute inset-0 z-10">
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-4 pt-12 pb-10 text-white">
                      <span className="mb-1.5 inline-block bg-lag-red px-2 py-0.5 text-[10px] font-bold tracking-[0.15em] uppercase">
                        {current?.post_category || 'Special Offer'}
                      </span>
                      <span className="line-clamp-2 block text-sm leading-snug font-semibold">{current?.post_title}</span>
                    </span>
                  </Link>

                  {/* dots */}
                  {offers.length > 1 && (
                    <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center gap-1.5">
                      {offers.map((p, i) => (
                        <button
                          key={p.post_id}
                          type="button"
                          onClick={() => setOfferIdx(i)}
                          aria-label={`Show offer ${i + 1}`}
                          aria-current={i === offerIdx}
                          className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${i === offerIdx ? 'w-5 bg-lag-red' : 'w-1.5 bg-white/70 hover:bg-white'}`}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
              <Shine />
            </div>
          </div>
        </Reveal>

        {/* ---------- VIDEOS ---------- */}
        <Reveal direction="left" delay={300} className="h-full">
          <div className={cardClass}>
            <ColumnHead
              title="VIDEOS"
              text="Watch all our videos and tvc’s by clicking."
            />
              <VideoPlayer id={videoId} title="LausAutoGroup video" />

              <div className="mt-5">
                <a
                  href="https://www.youtube.com/channel/UCCGMDt_JtTPbLmJkH5pJrKA/videos"
                  target="_blank"
                  rel="noreferrer"
                  className="group/yt relative flex w-full items-center justify-center gap-2 overflow-hidden border-2 border-lag-red px-5 py-3 text-sm font-semibold tracking-wide text-lag-red uppercase transition-colors duration-500 hover:text-white"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover/yt:translate-x-0"
                  />
                  <span className="relative">Visit our YouTube channel</span>
                  <svg
                    className="relative transition-transform duration-300 group-hover/yt:translate-x-1"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- AUTO PARTNERS ---------- */
function Partners() {
  return (
    <section
      className="bg-neutral-700 bg-cover bg-fixed bg-center"
      style={partnersBackground ? { backgroundImage: `url(${partnersBackground})` } : undefined}
    >
    <div className="bg-white/10 pt-10 pb-[60px] text-center text-white">
        <div className={container}>
          <Reveal>
            <h2 className="mb-10 text-[26px] font-semibold tracking-tight">Auto Partners</h2>
          </Reveal>

          <div className="grid gap-10 md:grid-cols-3">
            {partners.map((p, idx) => (
              <Reveal key={p.name} delay={idx * 150} className="group">
                <div className="h-[100px] overflow-hidden bg-white transition-transform duration-300 group-hover:-translate-y-1.5">
                  <Photo src={p.src} alt={p.name} label={`PARTNER LOGO – ${p.name}`} size="290 x 100 px" fit="contain" />
                </div>
                <p className="mt-[70px] text-sm [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">{p.text}</p>
                {p.cta && p.href && (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-lag-red underline-offset-4 hover:underline"
                  >
                    {p.cta}
                  </a>
                )}

              </Reveal>
            ))}
          </div>

          <Link
            to="/auto-partners"
            className="group relative mt-12 inline-block cursor-pointer overflow-hidden border border-lag-red bg-white px-[34px] py-3.5 text-sm font-bold tracking-wide text-lag-red transition-colors duration-500 hover:text-white"
          >
            <span className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover:translate-x-0" />
            <span className="relative">VIEW MORE</span>
          </Link>

          {!partnersBackground && (
            <p className="mt-6 text-xs text-white/50">[ Section background photo goes here: garage / service center ]</p>
          )}
        </div>
      </div>
    </section>
  )
}

/* number that counts up the first time it scrolls into view */
function CountUp({ to, suffix = '', duration = 1600 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1)
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.5 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [to, duration])

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

function About() {
  const stats = [
    { to: 38, suffix: '+', label: 'Years of service' },
    { to: 40, suffix: '', label: 'Dealerships' },
    { to: visibleCars().length + bikes.length, suffix: '', label: 'Auto brands' },
  ]

  return (
    <section className="relative overflow-hidden">
      {/* background decoration */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-neutral-300/40 blur-3xl" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#d4d4d4_1px,transparent_1px)] [background-size:22px_22px]"
      />

      <div className={`${container} relative grid grid-cols-1 gap-10 pt-[70px] pb-[90px] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,0.8fr)]`}>
        {/* ---------- COLUMN 1: text + stats ---------- */}
        <Reveal direction="right" className="group min-w-0">

          <h2 className={`${titleStyle} relative mb-7 block w-fit text-[34px] leading-tight`}>
            The LausAutoGroup
            <span className="absolute -bottom-2 left-0 h-[3px] w-full origin-left scale-x-[.25] bg-lag-red transition-transform duration-500 group-hover:scale-x-100" />
          </h2>

          <p className="mb-4 text-lg leading-snug font-medium text-neutral-800">
            The largest and fastest growing multi-brand automotive network in the country today.
          </p>

          <div className="space-y-2.5 border-l-2 border-lag-red/60 pl-4 text-sm leading-[1.9] text-neutral-600">
            <p>
              We are a highly respected name in providing customer care and satisfaction. We have established this
              strong reputation in the last 38 years by doing business that gives first-class sales and after-sales
              service to customers.
            </p>
            <p>
              Our 40 dealerships offer the widest selection of vehicles that suits your needs; be it for personal,
              family or business use.
            </p>
            <p>
              Choose what suits you, because at LausAutoGroup,
              <br />
              we have the right car for you!
            </p>
          </div>

          <a
            href="/about"
            className="group/btn relative mt-6 inline-flex overflow-hidden border border-lag-red px-7 py-3 text-sm font-semibold tracking-wide text-lag-red transition-colors duration-300 hover:text-white"
          >
            <span className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover/btn:translate-x-0" />
            <span className="relative">READ MORE</span>
          </a>
        </Reveal>

        {/* ---------- COLUMN 2: DPO/DPS card ---------- */}
        <Reveal direction="up" delay={150} className="min-w-0">
          <div className="border-t-4 border-lag-red bg-white p-5 shadow-lg shadow-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <h3 className={`${titleStyle} mb-1.5 text-2xl`}>DPO/DPS</h3>
            <p className="mb-4 text-[13px] leading-relaxed text-neutral-500">
              DATA PROTECTION OFFICER AND DATA PROCESSING SYSTEM
            </p>
            <DpoCarousel />
          </div>
        </Reveal>

        {/* ---------- COLUMN 3: hoverable logo ---------- */}
        <Reveal direction="left" delay={300} className="flex min-w-0 flex-col items-center gap-8">
          <a href="#" className="group/logo relative mx-auto block w-full max-w-[300px]">
            {/* red glow that fades in on hover */}
            <span aria-hidden className="absolute inset-4 rounded-full bg-lag-red/30 opacity-0 blur-2xl transition-opacity duration-500 group-hover/logo:opacity-100" />
            <img
              src={logoColor}
              alt="LausAutoGroup"
              className="relative w-full drop-shadow-md transition duration-500 ease-out group-hover/logo:-translate-y-2 group-hover/logo:scale-110 group-hover/logo:-rotate-2 group-hover/logo:drop-shadow-2xl"
            />
            {/* shadow underneath that shrinks as the logo lifts */}
            <span aria-hidden className="mx-auto mt-3 block h-3 w-3/4 rounded-full bg-black/10 blur-md transition-all duration-500 group-hover/logo:w-1/2 group-hover/logo:opacity-60" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Brands />
      <Highlights />
      <Partners />
      <About />
    </main>
  )
}