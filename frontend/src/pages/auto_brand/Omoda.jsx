import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import FacebookPage from '../../components/FacebookPage'

/* Finds images by file name only (assets/omoda), capital letters don't matter */
const images = import.meta.glob('../../assets/omoda/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const byFile = Object.fromEntries(
  Object.entries(images).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getImg = (name) => name && byFile[name.toLowerCase()]

/* ---------- DATA ---------- */
const omoda = {
  name: 'Omoda & Jaecoo',
  logo: 'omoda.png', // wide logo in the banner box
  inquireHref: '/omoda-contact-us',
  privacyHref: '#', // replace with the real Data Privacy Notice link
  categories: ['SUV'],
  models: [
    { name: 'Jaecoo J5', category: 'SUV', slug: null, image: 'J5.png' },
    { name: 'Jaecoo J5 EV', category: 'SUV', slug: null, image: 'J5 EV.png' },
    { name: 'Jaecoo J5 SHS', category: 'SUV', slug: null, image: 'J5 SHS.png' },
    { name: 'Jaecoo J6', category: 'SUV', slug: null, image: 'J6.png' },
  ],
  dealer: {
    name: 'Omoda & Jaecoo Clark',
    address: [
      'Laus Automotive Services Building, M.A Roxas Highway, Clark Freeport Zone, Clark, Philippines', 
    ],
    phoneGroups: [
      { label: 'Sales:', numbers: ['+63 919 062 0753'] }, // replace with the real number
    ],
    facebook: {
      name: 'Omoda & Jaecoo Clark',
      href: 'https://www.facebook.com/omodajaecooclark',
      height: 500,
    },
  },
}

const ALL = 'All Models'

function ModelCard({ model }) {
  const src = getImg(model.image)

  const card = (
    <div className="group">
      <div className="relative overflow-hidden bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/5 transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.3)]">
        {src ? (
          <img
            src={src}
            alt={model.name}
            loading="lazy"
            className="aspect-[16/10] w-full object-contain p-2 transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex aspect-[16/10] w-full items-center justify-center bg-neutral-200 px-2 text-center text-xs text-neutral-500">
            {model.image}
          </div>
        )}
        {/* red line that grows on hover */}
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lag-red transition-transform duration-500 group-hover:scale-x-100" />
      </div>
      <p className="mt-3 text-sm font-medium text-[#555] transition-colors duration-300 group-hover:text-lag-red md:text-base">
        {model.name}
      </p>
    </div>
  )

  // only models that have a detail page are links (set slug when the page exists)
  return model.slug ? (
    <Link
      to={`/brands/omoda/${model.slug}`}
      className="block outline-none focus-visible:ring-2 focus-visible:ring-lag-red"
    >
      {card}
    </Link>
  ) : (
    card
  )
}

export default function Omoda() {
  const [active, setActive] = useState(ALL)
  const logo = getImg(omoda.logo)
  const d = omoda.dealer

  const shown =
    active === ALL ? omoda.models : omoda.models.filter((m) => m.category === active)
  const countOf = (c) =>
    c === ALL ? omoda.models.length : omoda.models.filter((m) => m.category === c).length

  return (
    <main className="overflow-x-clip">
      <section className="relative bg-[#fcfcfc] py-10 md:py-16">
        {/* soft decoration */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-0">
          {/* ================= MAIN COLUMN ================= */}
          <div className="min-w-0 lg:col-span-9 lg:pr-10">
            {/* logo banner (dark, because the logo is light-colored) */}
            <Reveal direction="zoom">
              <div className="flex h-44 items-center justify-center border-2 border-neutral-300 bg-neutral-900 md:h-56">
                {logo ? (
                  <img
                    src={logo}
                    alt={omoda.name}
                    className="w-64 max-w-full object-contain md:w-[26rem]"
                  />
                ) : (
                  <span className="text-4xl font-bold text-white">{omoda.name}</span>
                )}
              </div>
            </Reveal>

            {/* inquire now */}
            <Reveal direction="left" delay={100}>
              <div className="mt-6 flex justify-end">
                <Link
                  to={omoda.inquireHref}
                  className="group relative inline-flex items-center gap-2 overflow-hidden border border-lag-red bg-white px-8 py-3 text-base font-bold tracking-wide text-lag-red uppercase transition-colors duration-500 hover:text-white"
                >
                  <span className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover:translate-x-0" />
                  <span className="relative">Inquire Now</span>
                  <svg
                    className="relative transition-transform duration-300 group-hover:translate-x-1"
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
                </Link>
              </div>
            </Reveal>

            {/* models panel */}
            <Reveal direction="up" delay={100}>
              <div className="mt-10 overflow-hidden border border-neutral-200 bg-[#f8f8f8] md:mt-14 md:grid md:grid-cols-[190px_1fr]">
                {/* categories */}
                <div>
                  <div className="flex items-center gap-3 px-5 py-4 text-sm text-[#555]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    All Models
                  </div>
                  <ul className="flex overflow-x-auto md:block md:overflow-visible">
                    {[ALL, ...omoda.categories].map((c) => (
                      <li key={c} className="shrink-0 md:shrink">
                        <button
                          type="button"
                          onClick={() => setActive(c)}
                          aria-pressed={active === c}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 border-b border-l-4 border-b-white/20 px-5 py-4 text-left text-sm whitespace-nowrap transition-all duration-300 md:whitespace-normal ${active === c
                            ? 'border-l-lag-red bg-lag-red text-white'
                            : 'border-l-transparent bg-[#2b2b2b] text-white hover:border-l-lag-red hover:bg-neutral-700 hover:pl-7'
                            }`}
                        >
                          <span>{c}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] ${active === c ? 'bg-white/25' : 'bg-white/10 text-neutral-300'
                              }`}
                          >
                            {countOf(c)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* model grid: replays the reveal when the category changes */}
                <div key={active} className="min-h-[300px] p-3 md:p-4">
                  {shown.length === 0 ? (
                    <p className="py-16 text-center text-[#888]">No models in this category yet.</p>
                  ) : (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 md:gap-y-10 xl:grid-cols-3">
                      {shown.map((m, i) => (
                        <Reveal key={m.name} direction="zoom" delay={(i % 3) * 100}>
                          <ModelCard model={m} />
                        </Reveal>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {/* footer notes */}
            <Reveal direction="up">
              <div className="mt-10 space-y-2 text-[15px] text-[#888]">
                <p>
                  Actual unit may vary from photo. Specifications &amp; colors are subject to
                  change without prior notice.
                </p>
                {omoda.privacyHref !== '#' && (
                  <p>
                    <a
                      href={omoda.privacyHref}
                      className="text-lag-red underline-offset-4 hover:underline"
                    >
                      Data Privacy Notice
                    </a>
                  </p>
                )}
              </div>
            </Reveal>
          </div>

          {/* ================= SIDEBAR ================= */}
          <aside className="lg:col-span-3 lg:border-l lg:border-neutral-200 lg:pl-8">
            <div className="lg:sticky lg:top-28">
              <Reveal direction="right">
                <h1 className="text-2xl leading-9 font-normal text-[#222] md:text-3xl">{d.name}</h1>
                <div className="mt-4 mb-6 h-1 w-16 rounded bg-lag-red" />
              </Reveal>

              <Reveal direction="right" delay={100}>
                <div className="space-y-5 text-[15px] leading-7 text-[#666]">
                  <p>
                    {d.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  {d.phoneGroups.map((g) => (
                    <p key={g.label}>
                      {g.label}
                      {g.numbers.map((n) => (
                        <a
                          key={n}
                          href={`tel:${n.replace(/[^\d+]/g, '')}`}
                          className="block transition-colors hover:text-lag-red"
                        >
                          {n}
                        </a>
                      ))}
                    </p>
                  ))}
                </div>
              </Reveal>

              {d.facebook && (
                <Reveal direction="up" delay={150}>
                  <div className="mt-8 overflow-hidden rounded-lg bg-white shadow-[0_6px_24px_-10px_rgba(0,0,0,0.25)] ring-1 ring-black/5">
                    <FacebookPage
                      href={d.facebook.href}
                      title={d.facebook.name}
                      height={d.facebook.height || 340}
                    />
                  </div>
                </Reveal>
              )}
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}