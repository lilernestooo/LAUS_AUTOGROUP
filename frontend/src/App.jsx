import { useEffect, useState } from 'react'
import { Routes, Route, useLocation, useParams, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import PageLoader from './components/PageLoader'
import Reveal from './components/Reveal'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Awards from './pages/Awards'
import AutoPartners from './pages/AutoPartners'
import Baic from './pages/auto_brand/BAIC'
import Brand from './pages/auto_brand/BMW'
import BMWModel from './pages/auto_brand/BMWModel'
import Carmix from './pages/auto_brand/Carmix'
import Changhe from './pages/auto_brand/Changhe'
import ChangheModel from './pages/auto_brand/ChangheModel'
import Chevrolet from './pages/auto_brand/Chevrolet'
import ChevroletModel from './pages/auto_brand/ChevroletModel'
import Chery from './pages/auto_brand/Chery'
import CheryModel from './pages/auto_brand/CheryModel'
import Ford from './pages/auto_brand/Ford'
import FordModel from './pages/auto_brand/FordModel'
import Foton from './pages/auto_brand/Foton'
import FotonModel from './pages/auto_brand/FotonModel'
import Fuso from './pages/auto_brand/Fuso'
import FusoModel from './pages/auto_brand/FusoModel'
import Geely from './pages/auto_brand/Geely'
import GeelyModel from './pages/auto_brand/GeelyModel'
import Haima from './pages/auto_brand/Haima'
import HaimaModel from './pages/auto_brand/HaimaModel'
import HyundaiPassenger from './pages/auto_brand/HyundaiPassenger'
import HyundaiTrucks from './pages/auto_brand/HyundaiTrucks'
import HyundaiPassengerModel from './pages/auto_brand/HyundaiPassengerModel'
import Jetour from './pages/auto_brand/Jetour'
import Jeep from './pages/auto_brand/Jeep'
import JeepModel from './pages/auto_brand/JeepModel'
import Kia from './pages/auto_brand/Kia'
import KiaModel from './pages/auto_brand/KiaModel'
import LynkCo from './pages/auto_brand/Lynk&Co'
import Mazda from './pages/auto_brand/Mazda'
import MazdaModel from './pages/auto_brand/MazdaModel'
import Mini from './pages/auto_brand/Mini'
import MiniModel from './pages/auto_brand/MiniModel'
import Mitsubishi from './pages/auto_brand/Mitsubishi'
import MitsubishiModel from './pages/auto_brand/MitsubishiModel'
import Peugeot from './pages/auto_brand/Peugeot'
import PeugeotModel from './pages/auto_brand/PeugeotModel'
import Suzuki from './pages/auto_brand/Suzuki'
import SuzukiModel from './pages/auto_brand/SuzukiModel'
import Volkswagen from './pages/auto_brand/Volkswagen'
import VolkswagenModel from './pages/auto_brand/VolkswagenModel'
import Omoda from './pages/auto_brand/Omoda'
import NewsPage from './pages/NewsPage'
import AdminPage from './pages/AdminPage'
import SpecialOffers from './pages/SpecialOffers'
import ContactUs from './pages/ContactUs'
import BMWPrivacy from './pages/bmw-pampanga-data-privacy-notice'
import ChevPrivacy from './pages/chevrolet-pampanga-data-privacy-notice'
import CheryPrivacy from './pages/geely-pampanga-data-privacy-notice'
import FotonPrivacy from './pages/foton-metro-clark-data-privacy-notice'
import HyundaiPrivacy from './pages/hyundai-baliwag-data-privacy-notice'
import HyundaiTrucksPrivacy from './pages/hyundai-clark-trucks-buses-data-privacy-notice'
import JeepPrivacy from './pages/jeep-clark-data-privacy-notice'
import KiaPrivacy from './pages/kia-pampanga-data-privacy-notice'
import MiniPrivacy from './pages/mini-pampanga-data-privacy-notice'
import PeugeotPrivacy from './pages/peugeot-data-privacy-notice'
import SuzukiPrivacy from './pages/suzuki-auto-san-fernando-data-privacy-notice'
import VolkswagenPrivacy from './pages/volkswagen-pampanga-data-privacy-notice'
import FindDealer from './pages/FindDealer'
import { isBrandActive } from './config/brands'

const ADMIN_PATH = '/lag-admin-login091226'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // wait a tick so the new page has rendered
      const t = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

/* ---------- BROWSER TAB TITLES ---------- */
const SITE = 'LausAutoGroup'

// main pages
const TITLES = {
  '/': 'LausAutoGroup - A Passion for Cars and Customer Care',
  '/about': 'About Us',
  '/awards': 'Awards & Recognitions',
  '/auto-partners': 'Auto Partners',
  '/news': 'Latest News and Events',
  '/special-offers': 'Special Offers',
  '/contact-us': 'Contact Us',
  '/find-a-dealer': 'Find a Dealer',
  '/find-dealer-location': 'Find a Dealer',
  '/data-privacy': 'Data Privacy Notice',
  '/chev-privacy': 'Chevrolet Data Privacy Notice',
  '/chery-privacy': 'Chery Data Privacy Notice',
  '/foton-privacy': 'Foton Data Privacy Notice',
  [ADMIN_PATH]: 'LausAutoGroup Login',
}

const BRAND_NAMES = {
  baic: 'BAIC',
  bmw: 'BMW',
  mini: 'MINI',
  fuso: 'FUSO',
  carmix: 'Carmix',
  omoda: 'Omoda & Jaecoo',
  'hyundai-passenger-cars': 'Hyundai Passenger Cars',
  'hyundai-trucks-and-buses': 'Hyundai Trucks and Buses',
}

const words = (slug) =>
  decodeURIComponent(slug)
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

function PageTitle() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname
    let title = TITLES[path]

    const contact = CONTACTS.find((c) => `/${c.path}` === path)
    if (contact) title = `Contact ${contact.label}`

    if (path === '/contact-us') {
      const name = new URLSearchParams(search).get('name')
      if (name && name !== 'Us') title = `Contact ${name.replace(/[^\w &.\-]/g, '').slice(0, 60)}`
    }

    if (!title && path.startsWith('/brands/')) {
      const [brandSlug, modelSlug] = path.split('/').slice(2)
      const brand = BRAND_NAMES[brandSlug] || words(brandSlug)
      title = modelSlug ? `${words(modelSlug)} - ${brand}` : brand
    }

    document.title = !title ? SITE : title.includes(SITE) ? title : `${title} - ${SITE}`
  }, [pathname, search])

  return null
}

const CONTACTS = [
  { path: 'baic-contact-us', code: 'BAIC', label: 'BAIC' },
  { path: 'bmw-contact-us', code: 'BMW', label: 'Premier Cars BMW' },
  { path: 'carmix-contact-us', code: 'MIX', label: 'Carmix' },
  { path: 'changhe-contact-us', code: 'CGH', label: 'Changhe', brand: 'changhe' },
  { path: 'hyundai-contact-us', code: 'HYN', label: 'Hyundai Cars' },
  { path: 'hyundai-trucks-contact-us', code: 'HYNT', label: 'Hyundai Trucks and Buses' },
  { path: 'chevrolet-contact-us', code: 'CHV', label: 'Chevrolet' },
  { path: 'chery-contact-us', code: 'CHRY', label: 'Chery' },
  { path: 'ford-contact-us', code: 'FRD', label: 'Ford' },
  { path: 'foton-contact-us', code: 'FTN', label: 'Foton' },
  { path: 'fuso-contact-us', code: 'FUSO', label: 'Fuso' },
  { path: 'geely-contact-us', code: 'GLY', label: 'Geely', brand: 'geely' },
  { path: 'haima-contact-us', code: 'HMA', label: 'Haima', brand: 'haima' },
  { path: 'jeep-contact-us', code: 'JEEP', label: 'Jeep' },
  { path: 'jetour-contact-us', code: 'JTR', label: 'Jetour' }, // JTR is a guess: use the real CRM brand code
  { path: 'kia-contact-us', code: 'KIA', label: 'Kia' },
  { path: 'lynkco-contact-us', code: 'LNK', label: 'Lynk & Co' },
  { path: 'mazda-contact-us', code: 'MZD', label: 'Mazda' },
  { path: 'mini-contact-us', code: 'MINI', label: 'MINI' },
  { path: 'mitsubishi-contact-us', code: 'MITS', label: 'Mitsubishi Carworld' },
  { path: 'peugeot-contact-us', code: 'PGT', label: 'Peugeot' },
  { path: 'suzuki-contact-us', code: 'SUZ', label: 'Suzuki' },
  { path: 'volkswagen-contact-us', code: 'VLKS', label: 'Volkswagen' },
  { path: 'omoda-contact-us', code: 'OMD', label: 'Omoda & Jaecoo' }, // OMD is a guess: use the real CRM brand code
]

/* ---------- 404 PAGE ---------- */
function NotFound() {
  const { pathname } = useLocation()

  // runs after PageTitle's effect, so this title wins
  useEffect(() => {
    document.title = `Page Not Found - ${SITE}`
  }, [pathname])

  const quick = [
    { label: 'Home', to: '/' },
    { label: 'Special Offers', to: '/special-offers' },
    { label: 'Latest News', to: '/news' },
    { label: 'Auto Partners', to: '/auto-partners' },
    { label: 'Contact Us', to: '/contact-us' },
  ]

  return (
    <main className="overflow-x-clip">
      <section className="relative bg-[#fcfcfc] py-20 md:py-32">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <Reveal direction="zoom">
            <p className="text-[110px] leading-none font-bold tracking-tighter text-[#111] md:text-[180px]">
              4<span className="text-lag-red">0</span>4
            </p>
          </Reveal>

          <Reveal direction="up" delay={100}>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#111] md:text-4xl">
              Oops! This road leads nowhere.
            </h1>
            <div className="mx-auto mt-4 h-1 w-16 rounded bg-lag-red" />
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-7 text-[#666]">
              The page you are looking for doesn’t exist, was moved, or the address was typed incorrectly.
            </p>
            <p className="mx-auto mt-2 max-w-full text-sm break-all text-[#999]">{pathname}</p>
          </Reveal>

          <Reveal direction="up" delay={200}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="group relative inline-flex items-center gap-2 overflow-hidden border-2 border-lag-red bg-white px-8 py-3 text-sm font-bold tracking-wide text-lag-red uppercase transition-colors duration-500 hover:text-white"
              >
                <span className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover:translate-x-0" />
                <span className="relative">Back to Home</span>
              </Link>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="cursor-pointer border-2 border-[#222] bg-white px-8 py-3 text-sm font-bold tracking-wide text-[#222] uppercase transition-colors duration-300 hover:bg-[#222] hover:text-white"
              >
                Go Back
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
              {quick.map((q) => (
                <Link key={q.to} to={q.to} className="text-[#666] underline-offset-4 transition-colors hover:text-lag-red hover:underline">
                  {q.label}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

// Shows the 404 page when a brand is switched off (see src/config/brands.js)
function BrandGate({ brand, children }) {
  return isBrandActive(brand) ? children : <NotFound />
}

// BMW needs the :slug parameter. Any slug other than "bmw" shows the 404 page.
function BrandRoute() {
  const { slug } = useParams()
  return slug === 'bmw' ? <Brand /> : <NotFound />
}

function BrandModelRoute() {
  const { slug } = useParams()
  return slug === 'bmw' ? <BMWModel /> : <NotFound />
}

export default function App() {
  const { pathname } = useLocation()
  const isAdmin = pathname === ADMIN_PATH || pathname.startsWith(`${ADMIN_PATH}/`)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <PageLoader />
      <ScrollToTop />
      <PageTitle />

      {/* scroll progress bar */}
      {!isAdmin && (
        <div
          className="fixed top-0 left-0 z-[60] h-[3px] bg-lag-red"
          style={{ width: `${progress}%` }}
        />
      )}

      {!isAdmin && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/awards" element={<Awards />} />
        <Route path="/auto-partners" element={<AutoPartners />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/special-offers" element={<SpecialOffers />} />
        <Route path={ADMIN_PATH} element={<AdminPage />} />
        <Route path="/contact-us" element={<ContactUs />} />
        {CONTACTS.filter((c) => !c.brand || isBrandActive(c.brand)).map((c) => (
          <Route key={c.path} path={`/${c.path}`} element={<ContactUs code={c.code} label={c.label} />} />
        ))}
        <Route path="/bmw-pampanga-data-privacy-notice" element={<BMWPrivacy />} />
        <Route path="/chevrolet-pampanga-data-privacy-notice" element={<ChevPrivacy />} />
        <Route path="/geely-pampanga-data-privacy-notice" element={<CheryPrivacy />} />
        <Route path="/foton-metro-clark-data-privacy-notice" element={<FotonPrivacy />} />
        <Route path="/hyundai-baliwag-data-privacy-notice" element={<HyundaiPrivacy />} />
        <Route path="/hyundai-clark-trucks-buses-data-privacy-notice" element={<HyundaiTrucksPrivacy />} />
        <Route path="/jeep-clark-data-privacy-notice" element={<JeepPrivacy />} />
        <Route path="/kia-pampanga-data-privacy-notice" element={<KiaPrivacy />} />
        <Route path="/mini-pampanga-data-privacy-notice" element={<MiniPrivacy />} />
        <Route path="/peugeot-data-privacy-notice" element={<PeugeotPrivacy />} />
        <Route path="/suzuki-auto-san-fernando-data-privacy-notice" element={<SuzukiPrivacy />} />
        <Route path="/volkswagen-pampanga-data-privacy-notice" element={<VolkswagenPrivacy />} />
        <Route path="/find-a-dealer" element={<FindDealer />} />
        <Route path="/find-dealer-location" element={<FindDealer />} />

        {/* brands: every specific route stays above /brands/:slug */}
        <Route path="/brands/baic" element={<Baic />} />
        <Route path="/brands/carmix" element={<Carmix />} />
        <Route path="/brands/changhe" element={<BrandGate brand="changhe"><Changhe /></BrandGate>} />
        <Route path="/brands/changhe/:model" element={<BrandGate brand="changhe"><ChangheModel /></BrandGate>} />
        <Route path="/brands/chevrolet" element={<Chevrolet />} />
        <Route path="/brands/chevrolet/:model" element={<ChevroletModel />} />
        <Route path="/brands/chery" element={<Chery />} />
        <Route path="/brands/chery/:model" element={<CheryModel />} />
        <Route path="/brands/ford" element={<Ford />} />
        <Route path="/brands/ford/:model" element={<FordModel />} />
        <Route path="/brands/foton" element={<Foton />} />
        <Route path="/brands/foton/:model" element={<FotonModel />} />
        <Route path="/brands/fuso" element={<Fuso />} />
        <Route path="/brands/fuso/:model" element={<FusoModel />} />
        <Route path="/brands/geely" element={<BrandGate brand="geely"><Geely /></BrandGate>} />
        <Route path="/brands/geely/:model" element={<BrandGate brand="geely"><GeelyModel /></BrandGate>} />
        <Route path="/brands/haima" element={<BrandGate brand="haima"><Haima /></BrandGate>} />
        <Route path="/brands/haima/:model" element={<BrandGate brand="haima"><HaimaModel /></BrandGate>} />
        <Route path="/brands/hyundai-passenger-cars" element={<HyundaiPassenger />} />
        <Route path="/brands/hyundai-passenger-cars/:model" element={<HyundaiPassengerModel />} />
        <Route path="/brands/hyundai-trucks-and-buses" element={<HyundaiTrucks />} />
        <Route path="/brands/jeep" element={<Jeep />} />
        <Route path="/brands/jeep/:model" element={<JeepModel />} />
        <Route path="/brands/jetour" element={<Jetour />} />
        <Route path="/brands/kia" element={<Kia />} />
        <Route path="/brands/kia/:model" element={<KiaModel />} />
        <Route path="/brands/lynk&co" element={<LynkCo />} />
        <Route path="/brands/mazda" element={<Mazda />} />
        <Route path="/brands/mazda/:model" element={<MazdaModel />} />
        <Route path="/brands/mini" element={<Mini />} />
        <Route path="/brands/mini/:model" element={<MiniModel />} />
        <Route path="/brands/mitsubishi" element={<Mitsubishi />} />
        <Route path="/brands/mitsubishi/:model" element={<MitsubishiModel />} />
        <Route path="/brands/peugeot" element={<Peugeot />} />
        <Route path="/brands/peugeot/:model" element={<PeugeotModel />} />
        <Route path="/brands/suzuki" element={<Suzuki />} />
        <Route path="/brands/suzuki/:model" element={<SuzukiModel />} />
        <Route path="/brands/volkswagen" element={<Volkswagen />} />
        <Route path="/brands/volkswagen/:model" element={<VolkswagenModel />} />
        <Route path="/brands/omoda" element={<Omoda />} />

        <Route path="/brands/:slug" element={<BrandRoute />} />
        <Route path="/brands/:slug/:model" element={<BrandModelRoute />} />

        {/* a post at the site root, like the old site: /unwrap-the-magic-of-driving... */}
        <Route path="/:slug" element={<NewsPage notFound={<NotFound />} />} />

        {/* anything else that doesn't match a page */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {!isAdmin && <Footer />}
      {!isAdmin && <BackToTop />}
    </>
  )
}