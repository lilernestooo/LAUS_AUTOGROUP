import Reveal from '../components/Reveal'
import brandsImg from '../assets/about/LAG-LOGO.png'
import dealerMap from '../assets/about/Dealership-Map-5-19-2026.jpg'

const titleStyle = 'font-semibold tracking-tight text-[#111]'

/* brand names taken from the text of this page */
const carBrands = [
  'Mitsubishi', 'Ford', 'FUSO', 'Hyundai', 'Chevrolet', 'BMW', 'Volkswagen', 'Kia', 'Suzuki',
  'Mazda', 'Peugeot', 'Jeep', 'Foton', 'MINI', 'Geely', 'MG', 'Haima', 'Changhe',
]
const bikeBrands = ['BMW Motorrad', 'Harley-Davidson', 'Vespa', 'Piaggio APE', 'Moto Guzzi', 'Aprilia', 'Triumph']

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="mb-10 text-center">
      <Reveal direction="up">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-lag-red">{eyebrow}</span>
        <h2 className={`${titleStyle} mt-2 text-3xl md:text-4xl`}>{title}</h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded bg-lag-red" />
      </Reveal>
    </div>
  )
}

/* glare that sweeps across an image on hover (the parent needs "group relative overflow-hidden") */
function Shine() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-none group-hover:translate-x-[400%] group-hover:transition-transform group-hover:duration-1000 group-hover:ease-out motion-reduce:hidden"
    />
  )
}

function Chips({ label, items }) {
  return (
    <div>
      <h3 className="mb-4 flex items-center gap-3 text-sm font-bold tracking-[0.2em] text-[#333] uppercase">
        <span className="h-4 w-1 rounded bg-lag-red" />
        {label}
        <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold tracking-normal text-neutral-500">
          {items.length}
        </span>
      </h3>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((b) => (
          <li
            key={b}
            className="cursor-default border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-[#555] transition duration-300 hover:-translate-y-0.5 hover:border-lag-red hover:bg-lag-red hover:text-white hover:shadow-md"
          >
            {b}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function AboutUs() {
  return (
    <main className="overflow-x-clip">
      {/* ---------- Intro ---------- */}
      <section className="relative bg-[#fcfcfc] py-12 md:py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal direction="down">
            <span className="text-xs font-bold tracking-[0.3em] text-lag-red uppercase">About us</span>
            <h1 className={`${titleStyle} mt-2 text-3xl md:text-5xl`}>LausAutoGroup</h1>
            <div className="mt-4 flex items-center gap-2 text-sm text-[#777]">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              August 2022
            </div>
            <div className="mt-5 mb-10 h-1 w-16 rounded bg-lag-red" />
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
            {/* main text */}
            <Reveal direction="right" delay={100} className="lg:col-span-3">
              <div className="border-l-4 border-lag-red pl-6 text-[15px] leading-8 text-[#666] md:text-base">
                <p>
                  <strong className="text-lag-dark">The LausAutoGroup</strong> is the largest and fastest growing
                  multi-brand automotive network in the country today. We are a highly respected name in providing
                  customer care and satisfaction. We have established this strong reputation in the last 45 years by
                  doing business that gives first-class sales and after-sales service to customers. Our dealerships
                  offer the widest selection of vehicles that suit your needs; be it for personal, family or business
                  use. Choose what suits you, because at LausAutoGroup,
                </p>
              </div>
            </Reveal>

            {/* slogan */}
            <Reveal direction="left" delay={200} className="lg:col-span-2">
              <div className="flex h-full items-center">
                <p className="text-2xl leading-snug font-bold text-lag-title md:text-3xl">
                  We have the right car for you!
                  <span className="mt-3 block h-1 w-16 rounded bg-lag-red" />
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal direction="up" delay={100}>
            <p className="mt-10 border-l-4 border-neutral-200 pl-6 text-[15px] leading-8 text-[#666] md:text-base">
              Over nearly four decades, the LausAutoGroup has steadily grown into more than 60 branches spanning three
              regions — Metro Manila, Central and Northern Luzon — making it the nation’s leading automotive
              powerhouse thus far. The LausAutoGroup currently has 20 of the world’s best automobile brands, and it
              also caters to motorcycle enthusiasts with the best motorbike brands in the world.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Brands ---------- */}
      <section className="relative bg-white py-12 md:py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lag-gray to-transparent" />
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle eyebrow="What we offer" title="Our Brands" />

          <Reveal direction="up" delay={100}>
            <div className="group relative overflow-hidden rounded-2xl bg-white p-3 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.2)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] md:p-4">
              <div className="aspect-[2/1] w-full overflow-hidden md:aspect-[7/2]">
                <img
                  src={brandsImg}
                  alt="LausAutoGroup car and motorcycle brands"
                  className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <Shine />
            </div>
          </Reveal>

          {/* brand names */}
          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal direction="right">
              <Chips label="Automobiles" items={carBrands} />
            </Reveal>
            <Reveal direction="left" delay={100}>
              <Chips label="Motorcycles" items={bikeBrands} />
            </Reveal>
          </div>

          {/* Carmix */}
          <Reveal direction="up">
            <div className="group relative mt-12 overflow-hidden bg-neutral-50 p-6 shadow-sm ring-1 ring-black/5 transition duration-300 hover:shadow-lg md:p-8">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-lag-red" />
              <p className="pl-3 text-[15px] leading-8 text-[#666] md:text-base">
                The LausAutoGroup is also a highly respected name in the local market for quality second hand cars, a
                reputation developed for 38 years now through{' '}
                <strong className="text-lag-dark">Carmix</strong> — featuring all car brands with affordable prices
                including trade in options.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Dealer network ---------- */}
      <section className="relative bg-[#fcfcfc] pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lag-gray to-transparent" />
        <div className="mx-auto max-w-5xl px-6">
          <SectionTitle eyebrow="Where to find us" title="Dealer Network" />

          <Reveal direction="up" delay={100}>
            <div className="group relative overflow-hidden rounded-2xl bg-white p-3 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.25)] ring-1 ring-black/5 transition duration-500 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] md:p-5">
              <img
                src={dealerMap}
                alt="LausGroup Dealer Network map"
                className="h-auto w-full rounded-lg"
                loading="lazy"
              />
              <Shine />
            </div>
            <div className="mt-5 flex justify-center">
              <a
                href={dealerMap}
                target="_blank"
                rel="noreferrer"
                className="group/btn relative inline-flex items-center gap-2 overflow-hidden border border-lag-red bg-white px-6 py-2.5 text-sm font-semibold tracking-wide text-lag-red uppercase transition-colors duration-500 hover:text-white"
              >
                <span className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover/btn:translate-x-0" />
                <span className="relative">Open full size</span>
                <svg className="relative transition-transform duration-300 group-hover/btn:translate-x-1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}