import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import FacebookPage from '../../components/FacebookPage'

/* Ford photos: put them in src/assets/ford/ (found by file name only, capital letters don't matter) */
const fordImages = import.meta.glob('../../assets/ford/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})
const fordByFile = Object.fromEntries(
  Object.entries(fordImages).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getFordImg = (name) => (name ? fordByFile[name.toLowerCase()] : undefined)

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
  name: 'Ford',
  logo: 'Ford-Logo.png',
  website: { label: 'www.lausfordgroup.com.ph', href: 'https://www.lausfordgroup.com.ph/' },
  //inquireHref: '/contact-us?brand=FRD&name=Ford',
  inquireHref: '/ford-contact-us',
  privacyHref: 'https://www.lausfordgroup.com.ph/data-privacy-notice',
  categories: ['Sports Coupe', 'Pick-up', 'Compact SUV', 'Midsize SUV', 'Full size SUV'],
  // add slug: 'ranger' to a model once its detail page and data file exist
  models: [
    { name: 'Ford Shelby Mustang', slug: 'shelby-mustang', category: 'Sports Coupe', image: 'Ford_Shelby_Thumbnail.jpg' },
    { name: 'Ford Mustang', slug: 'mustang', category: 'Sports Coupe', image: 'Ford_Mustang_Thumbnail.jpg' },
    { name: 'Ford Territory', slug: 'territory', category: 'Compact SUV', image: 'Territory Hyrbid.jpg' },
    { name: 'Ford Ranger', slug: 'ranger', category: 'Pick-up', image: 'Ford_NextGen-Ranger_Thumbnail.jpg' },
    { name: 'Ford Expedition', slug: 'expedition', category: 'Full size SUV', image: 'Ford_Expedition_Thumbnail.jpg' },
    { name: 'Ford NextGen Everest', slug: 'nextgen-everest', category: 'Midsize SUV', image: 'Ford_NextGen-Everest_Thumbnail.jpg' },
    { name: 'Ford Transit', slug: 'transit', category: 'Full size SUV', image: 'Ford_Transit_Thumbnail.jpg' },
    { name: 'Ford Explorer', slug: 'explorer', category: 'Midsize SUV', image: 'Ford_Explorer_Thumbnail.jpg' },
  ],

  dealers: [
    {
      name: 'Ford Cabanatuan',
      address: ['Maharlika Highway, Sumacab Este,', 'Cabanatuan City, 3100, Philippines'],
      phones: [
        { label: 'Sales:', numbers: ['+63 918 854 2222'] },
        { label: 'Trunk Line:', numbers: ['+63 44 464 0111'] },
        { label: 'Service:', numbers: ['+63 918 854 2986'] },
      ],
      hours: [
        {
          label: 'Parts Hours:',
          rows: [
            { day: 'Monday – Friday', time: '08:30AM – 05:30PM' },
            { day: 'Saturday', time: '08:30AM – 05:00PM' },
            { day: 'Sunday', time: 'Closed' },
          ],
        },
      ],
      //email: 'ngherrera@lausgroup.com.ph',
      facebook: 'https://www.facebook.com/fordcabanatuanofficial/',
      fbHeight: 330,
    },

    {
      name: 'Ford Clark',
      address: ['LGC Automotive Services Bldg., M.A.', 'Roxas Highway, Clark Freeport Zone 2009'],
      phones: [
        { label: 'Sales:', numbers: ['0998-599-0588 (Smart)'] },
        { label: 'Service:', numbers: ['0998-587-8486 (Smart)', '0998-967-0827 (Smart)'] },
        { label: 'Customer Relation:', numbers: ['0998-967-2757 (Smart)', '0998-966-8937 (Smart)'] },
        { label: 'Parts:', numbers: ['0998-967-0826 (Smart)'] },
        { label: 'Branch Manager:', numbers: ['0998-590-0383 (Smart)'] },
      ],
      //email: 'tpangeles@lausgroup.com.ph',
      facebook: 'https://www.facebook.com/FordClarkOfficial/',
      fbHeight: 330,
    },

    {
      name: 'Ford Dagupan',
      address: ['Lucao District, Dagupan City, 2400,', 'Philippines'],
      phones: [
        { label: 'Trunk Line:', numbers: ['+63 75 522 2222'] },
        { label: 'Sales:', numbers: ['+63 918 854 2197'] },
        { label: 'Service:', numbers: ['+63 918 854 2452'] },
        { label: 'CRM:', numbers: ['+63 918 854 2145', '+63 918 854 2301'] },
        { label: 'Branch Manager:', numbers: ['+63 918 854 2948'] },
      ],
      //email: 'dvelasco@lausgroup.com.ph',
      facebook: 'https://www.facebook.com/FordDagupanPage/',
      fbHeight: 330,
    },

    {
      name: 'Ford Ilocos Norte',
      address: ['San Marcos, San Nicolas, Ilocos Norte,', '2901, Philippines'],
      phones: [
        { label: 'Trunk Line:', numbers: ['+63 77 617 1063'] },
        { label: 'Sales:', numbers: ['+63 918 854 2276'] },
        { label: 'Service:', numbers: ['+63 919 062 1429'] },
        { label: 'Customer Relation:', numbers: ['+63 917 570 5992'] }, 
        { label: 'Branch Manager:', numbers: ['+63 918 854 2300'] },
      ],
      //email: 'jdduya@lausgroup.com.ph',
      facebook: 'https://www.facebook.com/fordilocosnorte/',
      fbHeight: 330,
    },
    
    {
      name: 'Ford Isabela',
      address: ['National Highway, Batal, Santiago City,', 'Isabela 3311, Philippines'],
      phones: [
        { label: 'Sales:', numbers: ['+63 918 854 2782'] },
        { label: 'Service:', numbers: ['+63 998 587 8244'] },
        { label: 'Customer Relation:', numbers: ['+63 918 854 2398'] },
        { label: 'Parts:', numbers: ['+63 919 065 0025'] },
        { label: 'Branch Manager:', numbers: ['+63 928 550 0803'] },
        { label: 'Deputy Branch Manager:', numbers: ['+63 918 854 2374'] },
      ],
      //email: 'jmrimando@lausgroup.com.ph',
      facebook: 'https://www.facebook.com/FordIsabelaPage/',
      fbHeight: 330,
    },
    
    {
      name: 'Ford Libis',
      address: ['186 E. Rodriguez Jr. Ave., Bagumbayan,', 'Quezon City, 1110, Philippines'],
      phones: [
        { label: 'Sales:', numbers: ['09188542730', '09188542292'] },
        { label: 'Service:', numbers: ['09985878331'] },
        { label: 'CRM:', numbers: ['09989542814', '09178983673', '09188542728', '09088746734'] },
        { label: 'Parts & Accessories:', numbers: ['09188542740', '09188542239'] },
        { label: 'Operations:', numbers: ['09188542724', '09188542730'] },
      ],
      //email: 'kslim@fordlibis.com.ph',
      facebook: 'https://www.facebook.com/OfficialFordLibisPage/',
      fbHeight: 330,
    },

    {
      name: 'Ford Metro Baguio',
      address: ['Marcos Highway, Tuba, Benguet', 'Philippines 2603'],
      phones: [
        { label: 'Sales:', numbers: ['+63 918 854 2453'] },
        { label: 'Service:', numbers: ['+63 918 854 2213'] },
        { label: 'Tel Number:', numbers: ['02 – 86372044'] },
        { label: 'Trunk Line:', numbers: ['+63 74 423 1641 to 42'] },
      ],
      //email: 'gcverinio@lausgroup.com.ph',
      facebook: 'https://www.facebook.com/fordmetrobaguio/',
      fbHeight: 330,
    },
    {
      name: 'Ford Pampanga',
      name: 'Ford Pampanga',
      address: ['Jose Abad Santos Avenue, City of San', 'Fernando, Pampanga, 2000, Philippines'],
      phones: [
        { label: 'Sales:', numbers: ['+63 998 551 8791', '+63 998 587 8665', '+63 918 854 2169  '] },
        { label: 'Service:', numbers: ['0918 854 2947', '0918 854 2402', '0918 854 2767'] },
        { label: 'Parts:', numbers: ['+63 918 854 2365', '+63 998 587 8235'] },
      ],
      //email: 'iddelacruz@lausgroup.com.ph',
      facebook: 'https://www.facebook.com/fordpampangalausgroup/',
      fbHeight: 330,
    },
    {
      name: 'Ford Subic',
      address: ['Lot C-2, Subic Bay Gateway Park, Phase', '1, Commercial Area, Subic Bay Freeport', 'Zone, 2209, Philippines'],
      phones: [
        { label: 'Sales:', numbers: ['+63 918 854 2421', '+63 918 854 2354'] },
        { label: 'Trunk Line:', numbers: ['+63 47 250 3673'] },
        { label: 'Service:', numbers: ['0998-587-8211', '0918-854-2217'] },
        { label: 'Parts:', numbers: ['0939-901-7195'] },
        { label: 'Customer Service:', numbers: ['0919-065-0310'] },
        { label: 'Bodyworks / Insurance:', numbers: ['0939-901-6899'] },
      ],
      //email: 'aclicudine@lausgroup.com.ph',
      facebook: 'https://www.facebook.com/FordSubicPage/',
      fbHeight: 150,
    },
    {
      name: 'Ford Tarlac',
      address: ['McArthur Highway, San Nicolas, Tarlac', 'City, Tarlac, 2300, Philippines'],
      phones: [
        { label: 'Sales:', numbers: ['+63 998 966 8707'] },
        { label: 'Service:', numbers: ['+63 998 587 8247', '+63 918 854 2466'] },
        { label: 'Customer Relation:', numbers: ['+63 918 854 2934', '+63 919 003 6317'] },
        { label: 'Operations:', numbers: ['+63 918 854 2322'] },
      ],
      //email: 'jspagco@lausgroup.com.ph',
      facebook: 'https://www.facebook.com/FordTarlacPage/',
      fbHeight: 150,
    },
  ],
}

/* ---------- SIDEBAR HELPERS ---------- */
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
const ClockIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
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

const ALL = 'All Models'
const telHref = (n) => `tel:${n.replace(/[^+\d]/g, '')}`

/* ---------- MODEL CARD ---------- */
function ModelCard({ model, to }) {
  const src = getFordImg(model.image)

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

/* ---------- ONE DEALER IN THE SIDEBAR ---------- */
function DealerBlock({ dealer, first }) {
  return (
    <div className={first ? '' : 'mt-8 border-t border-neutral-200 pt-8'}>
      <Reveal direction="right">
        <h2 className="text-2xl leading-9 font-normal text-[#222] md:text-3xl">{dealer.name}</h2>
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

          {dealer.hours &&
            dealer.hours.map((h) => (
              <InfoRow key={h.label} icon={<ClockIcon />} label={h.label.replace(':', '')}>
                <ul className="divide-y divide-neutral-100">
                  {h.rows.map((r) => (
                    <li
                      key={r.day}
                      className="flex flex-wrap items-baseline justify-between gap-x-3 py-1.5 text-[13px] first:pt-0 last:pb-0"
                    >
                      <span className="text-[#222]">{r.day}</span>
                      <span className={r.time === 'Closed' ? 'font-medium text-lag-red' : ''}>
                        {r.time}
                      </span>
                    </li>
                  ))}
                </ul>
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

      {/* real live facebook page embed */}
      <Reveal direction="up" delay={150}>
        <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-[0_6px_24px_-10px_rgba(0,0,0,0.25)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] hover:ring-lag-red/40">
          <FacebookPage
            href={dealer.facebook}
            title={`${dealer.name} Facebook Page`}
            height={340}
            hideCover={dealer.hideCover}
          />
        </div>
      </Reveal>
    </div>
  )
}

/* ---------- THE PAGE ---------- */
export default function Ford() {
  const [active, setActive] = useState(ALL)
  const logo = getBanner(brand.logo) || getBrandLogo(brand.logo) || getFordImg(brand.logo)

  const shown = active === ALL ? brand.models : brand.models.filter((m) => m.category === active)
  const countOf = (c) =>
    c === ALL ? brand.models.length : brand.models.filter((m) => m.category === c).length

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
                    className="w-44 max-w-full object-contain md:w-72"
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

            {/* models panel */}
            <Reveal direction="up" delay={100}>
              <div className="mt-10 overflow-hidden border border-neutral-200 bg-[#f8f8f8] md:mt-14 md:grid md:grid-cols-[190px_1fr]">
                {/* categories */}
                <div className="md:bg-transparent">
                  <div className="flex items-center gap-3 px-5 py-4 text-sm text-[#555]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    All Models
                  </div>
                  <ul className="flex overflow-x-auto md:block md:overflow-visible">
                    {[ALL, ...brand.categories].map((c) => (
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
                          <ModelCard
                            model={m}
                            to={m.slug ? `/brands/ford/${m.slug}` : null}
                          />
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
                  Visit Us:{' '}
                  <a
                    href={brand.website.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lag-red underline-offset-4 hover:underline"
                  >
                    {brand.website.label}
                  </a>
                </p>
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

          {/* ================= SIDEBAR: 10 DEALERS (scrolls inside itself) ================= */}
          <aside className="lg:col-span-3 lg:border-l lg:border-neutral-200 lg:pl-4">
            <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-x-hidden lg:overflow-y-auto lg:p-2 [scrollbar-color:#b5b5b5_#e5e5e5] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:bg-neutral-400 [&::-webkit-scrollbar-thumb:hover]:bg-neutral-500 [&::-webkit-scrollbar-track]:bg-neutral-200">
              {brand.dealers.map((d, i) => (
                <DealerBlock key={d.name} dealer={d} first={i === 0} />
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}