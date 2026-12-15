import { useEffect, useRef, useState } from 'react'
import Reveal from '../components/Reveal'

/* Loads every image under assets/autopartners. Found by file name only, capital letters don't matter.
   A missing file never breaks the build. */
const images = import.meta.glob('../assets/autopartners/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const byFile = Object.fromEntries(
  Object.entries(images).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getImg = (name) => (name ? byFile[name.toLowerCase()] : undefined)

// same title style as the News page
const title = 'font-semibold tracking-tight text-[#111]'

/* ---------- DATA ----------
   href is optional. Without it the logo is a plain, non-clickable image. */
const partners = [
  { name: 'Corporate Guarantee', image: 'cg-front.jpg', href: 'https://corporateguarantee.com.ph/' },
  { name: 'Laus Auto Finance', image: 'LAUS-AUTO-FINANCE.png', href: 'https://lausgroup.com.ph/laus-auto-finance/' },
  { name: 'Tire City Goodyear Autocare', image: 'tire-city-Goodyear.png', fixed: true },
  { name: 'Carworld Caltex, Inc.', image: 'caltex.png', fixed: true },
  { name: 'Yokohama', image: 'Yokohama-vector-logo.png', fixed: true },
  { name: 'Voltronic Motor Oil & Lubricants', image: 'voltonic.jpg', href: 'https://lausgroup.com.ph/voltronic/' },
  { name: 'Hüper Optik', image: 'HUPER-OPTIK-SLIDER.jpg', href: 'https://lausgroup.com.ph/huper-optik/' },
  { name: 'Laus Auto Services', image: 'las-websticky-logo.jpg', fixed: true },
]

const sortByName = (list) =>
  [...list].sort((a, b) => a.name.trim().localeCompare(b.name.trim(), 'en', { sensitivity: 'base' }))

const story = [
  'Is the group’s guiding philosophy that continues to transform the way every dealership conducts business. The dealerships have garnered the special distinction both in the sales and aftersales categories as a testament to their commitment and dedication to excellence, innovation and customer satisfaction.',
  'Through the years, capitalizing on its core values and pursuit of excellence, the LausGroup successfully expanded with other ancillary business units complementing the dynamic growth of its auto dealership. These include CGIC, a non-life insurance company with ISO 9001: 2008 certification, auto financing, Huper-Optik nano-ceramic films, Voltronic motor oil, Carworld Caltex, Goodyear Tire City and Yokohama Pampanga.',
  'The LausGroup has invested in local media through RWFM radio station, CLTV station and Sunstar Pampanga, in line with his vision of boosting growth and development in the countryside. Other businesses include Max’s restaurants, Familyville real estate and the newest addition to the corporate family, the Laus Group Event Centre. The highly dynamic and competitive business organization is composed of approximately 1,600 employees in more than 60 business units.',
  'The LausGroup soars even higher today as it continues to venture into new horizons, equipped with precise vision and unwavering commitment.',
]

/* number that counts up the first time it scrolls into view */
function CountUp({ to, suffix = '', plain = false, duration = 1600 }) {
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
      {plain ? n : n.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}


function PartnerCard({ partner }) {
  const src = getImg(partner.image)

  // fixed card: no hover effects and not clickable
  if (partner.fixed) {
    return (
      <div className="flex h-full flex-col overflow-hidden bg-white shadow-[0_2px_10px_rgba(0,0,0,0.07)] ring-1 ring-black/5">
        <div className="flex h-32 items-center justify-center px-5 md:h-36">
          {src ? (
            <img
              src={src}
              alt={partner.name}
              loading="lazy"
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <span className="text-center text-sm text-neutral-400">{partner.image}</span>
          )}
        </div>
        <div className="mt-auto border-t border-neutral-100 px-4 py-3">
          <span className="text-[13px] leading-snug font-medium text-[#555]">{partner.name}</span>
        </div>
      </div>
    )
  }

  const inner = (
    <div className="group relative flex h-full flex-col overflow-hidden bg-white shadow-[0_2px_10px_rgba(0,0,0,0.07)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.3)]">
      {/* logo tile */}
      <div className="relative flex h-32 items-center justify-center px-5 md:h-36">
        {src ? (
          <img
            src={src}
            alt={partner.name}
            loading="lazy"
            className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-110"
          />
        ) : (
          <span className="text-center text-sm text-neutral-400">{partner.image}</span>
        )}
        {/* glare that sweeps across on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent transition-none group-hover:translate-x-[400%] group-hover:transition-transform group-hover:duration-1000 motion-reduce:hidden"
        />
      </div>

      {/* name + visit */}
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-neutral-100 px-4 py-3">
        <span className="text-[13px] leading-snug font-medium text-[#555] transition-colors duration-300 group-hover:text-lag-red">
          {partner.name}
        </span>
        {partner.href && (
          <svg
            className="shrink-0 text-lag-red transition-transform duration-300 group-hover:translate-x-1"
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
        )}
      </div>

      {/* red line that grows on hover */}
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lag-red transition-transform duration-500 group-hover:scale-x-100" />
    </div>
  )

  return partner.href ? (
    <a
      href={partner.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${partner.name}`}
      title={partner.name}
      className="block h-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-lag-red"
    >
      {inner}
    </a>
  ) : (
    inner
  )
}

export default function AutoPartners() {
  return (
    <main className="overflow-x-clip">
      {/* ---------- Title + partner cards ---------- */}
      <section className="relative bg-[#fcfcfc] pt-12 pb-8 md:pt-20 md:pb-10">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal direction="down">
            <span className="text-xs font-bold tracking-[0.3em] text-lag-red uppercase">LausAutoGroup</span>
            <h1 className={`${title} mt-2 text-3xl md:text-5xl`}>Auto Partners</h1>
            <div className="mt-5 h-1 w-16 rounded bg-lag-red" />
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-4 md:mt-16 md:gap-6 lg:grid-cols-4">
            {sortByName(partners).map((p, i) => (
              <Reveal key={p.name} direction="zoom" delay={(i % 4) * 100} className="h-full">
                <PartnerCard partner={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- The LausGroup of Companies ---------- */}
      <section className="relative bg-white pt-10 pb-20 md:pt-14 md:pb-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal direction="right">
            <h2 className={`${title} text-3xl md:text-4xl`}>The LausGroup of Companies</h2>
            <div className="mt-4 mb-8 h-1 w-16 rounded bg-lag-red" />
          </Reveal>

          <Reveal direction="right" delay={100}>
            <p className="border-l-4 border-lag-red bg-neutral-50 p-6 text-[15px] leading-8 text-[#666] shadow-sm md:text-base">
              a diversified conglomerate with automotive dealership as its core business, was founded in 1978 by its
              Chairman and CEO, Liberato “Levy” P. Laus, a multi-awarded Filipino entrepreneur from the City of San
              Fernando, Pampanga. Carworld, Incorporated, its flagship company, began as a small allied sub-dealer in
              then countryside environment.
            </p>
          </Reveal>

          {/* quote band */}
          <Reveal direction="zoom">
            <div className="relative my-12 overflow-hidden bg-lag-dark px-6 py-10 text-center md:my-16 md:py-14">
              <span aria-hidden className="pointer-events-none absolute top-0 left-4 text-[10rem] leading-none text-lag-red/30 select-none">“</span>
              <h3 className="relative text-xl font-bold text-white md:text-3xl">A Passion for Cars and Customer Care</h3>
              <div className="relative mx-auto mt-5 h-1 w-16 rounded bg-lag-red" />
            </div>
          </Reveal>
          <div className="space-y-5 text-[15px] leading-8 text-[#666] md:text-base">
            {story.map((text, i) => (
              <Reveal key={i} direction="up">
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}