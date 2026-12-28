import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import FacebookPage from '../../components/FacebookPage'

/* Finds images by file name only (assets/banners or assets/brand), capital letters don't matter */
const images = import.meta.glob(
  [
    '../../assets/carmix/*.{jpg,jpeg,png,webp}',
    '../../assets/banners/*.{jpg,jpeg,png,webp}',
    '../../assets/brand/*.{jpg,jpeg,png,webp}',
  ],
  { eager: true, import: 'default' }
)
const byFile = Object.fromEntries(
  Object.entries(images).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getImg = (name) => byFile[name.toLowerCase()]

/* ---------- DATA ---------- */
const carmix = {
  title: 'Visit Carmix',
  dealer: 'CarmixPampanga',
  address: 'Jose, Abad Santos Avenue, City of San Fernando, Pampanga, 2000, Philippines',
  phoneGroups: [
    { label: 'Trunk Line:', numbers: ['+63 45 861 4775', '+63 45 961 7746'] },
    { label: 'Ext Lines-Fax:', numbers: ['+63 45 963 9622', '+63 45 961 3937'] },
    { label: 'Sales Manager:', numbers: ['+63 918 854 2477'] },
    { label: 'Sales Admin:', numbers: ['+63 999 223 2438'] },
    { label: 'Business Manager:', numbers: ['+63 918 854 2215'] },
    { label: 'Business Manager / Consultant:', numbers: ['+63 918 854 2231'] },
  ],
  //email: 'edolalia@lausgroup.com.ph',
    //inquireHref: '/contact-us?brand=MIX&name=Carmix', 
    inquireHref: '/carmix-contact-us',
  privacyHref: 'https://carmixlausgroup.com.ph/data-privacy-notice/', 
  facebook: {
    name: 'Carmix Pampanga',
    followers: '13,611',
    logo: 'fb-carmix.jpg', 
    href: 'https://www.facebook.com/carmixpampangaofficial/',
  },
  banner: {
    image: 'carmix-pampanga-lag.jpg', // big photo (the text is already printed on it)
    title: 'Carmix Pampanga',
  },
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

export default function Carmix() {
  const banner = getImg(carmix.banner.image)

  return (
    <main className="overflow-x-clip">
      <section className="relative bg-[#fcfcfc] py-10 md:py-16">
        {/* soft decoration */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-0">
          {/* ================= MAIN COLUMN ================= */}
          <div className="min-w-0 lg:col-span-9 lg:pr-10">
            {/* title + inquire now */}
            <Reveal direction="down">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-3xl font-normal text-[#222] md:text-4xl">{carmix.title}</h2>
                <Link
                  to={carmix.inquireHref}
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
              <div className="mt-4 h-1 w-16 rounded bg-lag-red" />
            </Reveal>

            {/* banner photo with the text on top */}
            <Reveal direction="up" delay={100}>
              <div className="group relative mt-10 overflow-hidden bg-neutral-200 shadow-[0_6px_24px_-10px_rgba(0,0,0,0.25)] ring-1 ring-black/5">
                {banner ? (
                  <img
                    src={banner}
                    alt={carmix.banner.title}
                    className="w-full transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex aspect-[851/373] w-full items-center justify-center px-4 text-center text-sm text-neutral-500">
                    Add the photo: src/assets/carmix/{carmix.banner.image}
                  </div>
                )}
              </div>
            </Reveal>

            {/* footer note */}
            <Reveal direction="up">
              <p className="mt-10 text-[15px]">
                <a
                  href={carmix.privacyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lag-red underline-offset-4 hover:underline"
                >
                  Data Privacy Notice
                </a>
              </p>
            </Reveal>
          </div>

          {/* ================= SIDEBAR ================= */}
          <aside className="lg:col-span-3 lg:border-l lg:border-neutral-200 lg:pl-8">
            <div className="lg:sticky lg:top-28">
              <Reveal direction="right">
                <h1 className="text-2xl leading-9 font-normal text-[#222] md:text-3xl">
                  {carmix.dealer}
                </h1>
                <div className="mt-4 mb-6 h-1 w-16 rounded bg-lag-red" />
              </Reveal>

              <Reveal direction="right" delay={100}>
                <div className="divide-y divide-neutral-100 border-t-4 border-lag-red bg-white p-4 shadow-[0_6px_24px_-10px_rgba(0,0,0,0.2)] ring-1 ring-black/5">
                  <InfoRow icon={<PinIcon />} label="Address">
                    {carmix.address}
                  </InfoRow>

                  {carmix.phoneGroups.map((g) => (
                    <InfoRow key={g.label} icon={<PhoneIcon />} label={g.label.replace(':', '')}>
                      {g.numbers.map((n) => (
                        <a
                          key={n}
                          href={`tel:${n.replace(/[^\d+]/g, '')}`}
                          className="block font-medium text-[#222] transition-colors hover:text-lag-red"
                        >
                          {n}
                        </a>
                      ))}
                    </InfoRow>
                  ))}

                  {/*{carmix.email && (
                    <InfoRow icon={<MailIcon />} label="E-mail">
                      <a
                        href={`mailto:${carmix.email}`}
                        className="block text-[13px] font-medium text-[#222] transition-colors [overflow-wrap:anywhere] hover:text-lag-red"
                      >
                        {carmix.email}
                      </a>
                    </InfoRow>
                    )}*/}
                </div>
              </Reveal>

             <Reveal direction="up" delay={150}>
              <div className="mt-6 overflow-hidden rounded-lg bg-white shadow-[0_6px_24px_-10px_rgba(0,0,0,0.25)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)]">
                <FacebookPage href={carmix.facebook.href} title={carmix.facebook.name} />
              </div>
            </Reveal>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}