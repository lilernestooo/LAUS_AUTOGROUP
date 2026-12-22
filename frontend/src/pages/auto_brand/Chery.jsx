import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import FacebookPage from '../../components/FacebookPage'

/* Chery photos: put them in src/assets/chery/ (found by file name only, capital letters don't matter) */
const cheryImages = import.meta.glob('../../assets/chery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const cheryByFile = Object.fromEntries(
  Object.entries(cheryImages).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getCheryImg = (name) => (name ? cheryByFile[name.toLowerCase()] : undefined)

/* big dealer logo: assets/banners first, then assets/brand */
const bannerImages = import.meta.glob('../../assets/banners/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const bannerByFile = Object.fromEntries(
  Object.entries(bannerImages).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getBanner = (name) => bannerByFile[name.toLowerCase()]

const brandImages = import.meta.glob('../../assets/brand/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const brandByFile = Object.fromEntries(
  Object.entries(brandImages).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getBrandLogo = (name) => brandByFile[name.toLowerCase()]

/* ---------- DATA ---------- */
const brand = {
  name: 'Chery',
  logo: 'Chery-260x139.png', // from assets/banners/, falls back to assets/brand/
  //inquireHref: '/contact-us?brand=CHRY&name=Chery',
  inquireHref: '/chery-contact-us',
  privacyHref: '/geely-pampanga-data-privacy-notice', 
  // add slug: 't2pro' to a model once its detail page and data file exist
  models: [
    { name: 'T2Pro', slug: 't2pro', image: 'T2Pro-Thumbnail.jpg' },
    { name: 'T5x ProHybrid', slug: 't5x-prohybrid', image: 'T5xProHybrid-Thumbnail.jpg' },
    { name: 'T7 Pro', slug: 't7-pro', image: 'C_T7pro-MHEV-Thumbnail.jpg' },
    { name: 'TIAGGO 8 Pro e+', slug: 'tiaggo-8-pro-e', image: 'TIGGO-8-Pro-e-Thumbnail.jpg' },
  ],
  dealer: {
    name: 'Chery Pampanga',
    address: ['Jose Abad Santos Ave, Bacolor, Pampanga , 2001'],
    phones: [
      { label: 'Sales:', numbers: ['0919 065 0051', '0919 065 6710', '0919 065 6711', '0999 226 6049', '0998 862 7899'] },
      { label: 'Service:', numbers: ['0918 854 2943'] },
      { label: 'Customer Relation:', numbers: ['0918 854 2263'] },
      { label: 'Business Manager:', numbers: ['0918 854 2256'] },
    ],
    //email: 'emdelrosario@lausgroup.com.ph',
    facebook: {
      name: 'Chery Bacolor Pampanga',
      href: 'https://www.facebook.com/CheryBacolorPampanga/',
      height: 360,
    },
  },
}

const PinIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0116 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)
const PhoneIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z" />
  </svg>
)
/*const MailIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
)*/

function InfoRow({ icon, label, children }) {
  return (
    <div className="py-3.5 first:pt-0 last:pb-0">
      <div className="mb-1.5 flex items-center gap-2 text-lag-red">
        <span className="shrink-0">{icon}</span>
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#777] uppercase">{label}</p>
      </div>
      <div className="text-[14px] leading-6 text-[#555]">{children}</div>
    </div>
  )
}

const telHref = (n) => `tel:${n.replace(/[^+\d]/g, '')}`

/* ---------- MODEL CARD ---------- */
function ModelCard({ model, to }) {
  const src = getCheryImg(model.image)

  const card = (
    <div className="group">
      <div className="relative overflow-hidden bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/5 transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.3)]">
        {src ? (
          <img
            src={src}
            alt={model.name}
            loading="lazy"
            className="aspect-[16/10] w-full object-contain transition duration-700 group-hover:scale-105"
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

  // only models that have a detail page are links
  return to ? (
    <Link to={to} className="block outline-none focus-visible:ring-2 focus-visible:ring-lag-red">
      {card}
    </Link>
  ) : (
    card
  )
}

/* ---------- THE PAGE ---------- */
export default function Chery() {
  const logo = getBanner(brand.logo) || getBrandLogo(brand.logo)
  const { dealer } = brand

  return (
    <main className="overflow-x-clip">
      <section className="relative bg-[#fcfcfc] py-10 md:py-16">
        {/* soft decoration */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-0">
          {/* ================= MAIN COLUMN ================= */}
          <div className="min-w-0 lg:col-span-9 lg:pr-10">
            {/* brand logo */}
            <Reveal direction="zoom">
              <div className="flex h-44 items-center justify-center border-2 border-neutral-300 bg-[#cecece] md:h-56">
                {logo ? (
                  <img
                    src={logo}
                    alt={brand.name}
                    className="w-48 max-w-full object-contain md:w-64"
                  />
                ) : (
                  <span className="text-4xl font-bold text-lag-dark">{brand.name}</span>
                )}
              </div>
            </Reveal>

            {/* inquire now */}
            <Reveal direction="left" delay={100}>
              <div className="mt-6 flex justify-end">
                <Link
                  to={brand.inquireHref}
                  className="group relative inline-flex items-center gap-2 overflow-hidden border border-lag-red bg-white px-8 py-3 text-base font-bold tracking-wide text-lag-red uppercase transition-colors duration-500 hover:text-white"
                >
                  {/* red fill that slides in from the left */}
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

            {/* models panel (no categories on the original, so only the All Models header) */}
            <Reveal direction="up" delay={100}>
              <div className="mt-10 overflow-hidden border border-neutral-200 bg-[#f8f8f8] md:mt-14 md:grid md:grid-cols-[190px_1fr]">
                <div className="flex items-center gap-3 px-5 py-4 text-sm text-[#555] md:items-start">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  All Models
                </div>

                <div className="min-h-[300px] p-3 md:p-4">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 md:gap-y-10 xl:grid-cols-3">
                    {brand.models.map((m, i) => (
                      <Reveal key={m.name} direction="zoom" delay={(i % 3) * 100}>
                        <ModelCard
                          model={m}
                          to={m.slug ? `/brands/chery/${m.slug}` : null}
                        />
                      </Reveal>
                    ))}
                  </div>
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
                <p>
                  <a
                    href={brand.privacyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lag-red underline-offset-4 hover:underline"
                  >
                    Data Privacy Notice
                  </a>
                </p>
              </div>
            </Reveal>
          </div>

          {/* ================= SIDEBAR ================= */}
          <aside className="lg:col-span-3 lg:border-l lg:border-neutral-200 lg:pl-6">
            <div className="lg:sticky lg:top-28">
              <Reveal direction="right">
                <h1 className="text-2xl leading-9 font-normal text-[#222] md:text-3xl">
                  {dealer.name}
                </h1>
                <div className="mt-4 mb-6 h-1 w-16 rounded bg-lag-red" />
              </Reveal>

              <Reveal direction="right" delay={100}>
                <div className="divide-y divide-neutral-100 border-t-4 border-lag-red bg-white p-4 shadow-[0_6px_24px_-10px_rgba(0,0,0,0.2)] ring-1 ring-black/5">
                  <InfoRow icon={<PinIcon />} label="Address">
                    {dealer.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </InfoRow>

                  {dealer.phones.map((group) => (
                    <InfoRow key={group.label} icon={<PhoneIcon />} label={group.label.replace(':', '')}>
                      {group.numbers.map((n) => (
                        <a
                          key={n}
                          href={telHref(n)}
                          className="block font-medium text-[#222] transition-colors hover:text-lag-red"
                        >
                          {n}
                        </a>
                      ))}
                    </InfoRow>
                  ))}

                {/*{dealer.email && (
                    <InfoRow icon={<MailIcon />} label="E-mail">
                      <a
                        href={`mailto:${dealer.email}`}
                        className="block text-[13px] font-medium text-[#222] transition-colors [overflow-wrap:anywhere] hover:text-lag-red"
                      >
                        {dealer.email}
                      </a>
                    </InfoRow>
                  )}*/}
                  
                </div>
              </Reveal>

              {/* real facebook page view */}
              <Reveal direction="up" delay={150}>
                <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-[0_6px_24px_-10px_rgba(0,0,0,0.25)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)]">
                  <FacebookPage
                    href={dealer.facebook.href}
                    title={dealer.facebook.name}
                    height={dealer.facebook.height || 340}
                  />
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}