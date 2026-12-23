import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { isBrandActive } from '../config/brands'
import logo from '../assets/logo/LAG_WhiteRed_Logo.png'

/* Same routes as the navbar, in alphabetical order. A link without "to" is a placeholder until its page exists. */
const dealers = [
  { label: 'BAIC', to: '/brands/baic' },
  { label: 'BMW', to: '/brands/bmw' },
  { label: 'Carmix', to: '/brands/carmix' },
  { label: 'Changhe', to: '/brands/changhe', brand: 'changhe' },
  { label: 'Chery', to: '/brands/chery' },
  { label: 'Chevrolet', to: '/brands/chevrolet' },
  { label: 'Ford', to: '/brands/ford' },
  { label: 'Foton', to: '/brands/foton' },
  { label: 'Fuso', to: '/brands/fuso' },
  { label: 'Geely', to: '/brands/geely', brand: 'geely' },
  { label: 'Haima', to: '/brands/haima', brand: 'haima' },
  { label: 'Hyundai Passenger Cars', to: '/brands/hyundai-passenger-cars' },
  { label: 'Hyundai Trucks and Buses', to: '/brands/hyundai-trucks-and-buses' },
    { label: 'iCAUR', comingSoon: true }, 
  //{ label: 'Jeep', to: '/brands/jeep' },
  { label: 'Jetour', to: '/brands/jetour' },
  { label: 'Kia', to: '/brands/kia' },
  { label: 'Lynk & Co', to: '/brands/lynk-co' },
  { label: 'Mazda', to: '/brands/mazda' },
  { label: 'MINI', to: '/brands/mini' },
  { label: 'Mitsubishi', to: '/brands/mitsubishi' },
  { label: 'Omoda & Jaecoo', to: '/brands/omoda' },
  //{ label: 'Peugeot', to: '/brands/peugeot' },
  //{ label: 'Piaggio APE' }, // no page yet (also hidden in the navbar)
  { label: 'Suzuki', to: '/brands/suzuki' },
  //{ label: 'Volkswagen', to: '/brands/volkswagen' },
]

const badgeClass =
  'group inline-flex items-center gap-2 rounded-full border border-white/15 bg-lag-darker py-2 pr-4 pl-3 text-sm font-medium tracking-wide text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-lag-red hover:bg-lag-red hover:shadow-lg hover:shadow-lag-red/30'

function DealerBadge({ dealer }) {
  const [soon, setSoon] = useState(false)
  const content = (
    <>
      <span className="h-2 w-2 rounded-full bg-lag-red transition-colors duration-300 group-hover:bg-white" />
      {dealer.label}
      {dealer.to && (
        <svg
          className="transition-transform duration-300 group-hover:translate-x-1"
          width="14"
          height="14"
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
    </>
  )

  // brand without a page yet: clicking it shows a small "Coming soon" note
  if (dealer.comingSoon) {
    return (
      <span className="relative inline-block">
        <button
          type="button"
          onClick={() => {
            setSoon(true)
            setTimeout(() => setSoon(false), 2000)
          }}
          className={`${badgeClass} cursor-pointer`}
        >
          {content}
        </button>
        {soon && (
          <span
            role="status"
            className="absolute -top-9 left-1/2 -translate-x-1/2 rounded-full bg-lag-red px-3 py-1 text-[11px] font-bold tracking-wider whitespace-nowrap text-white uppercase shadow-lg"
          >
            Coming soon
          </span>
        )}
      </span>
    )
  }

  return dealer.to ? (
    <Link to={dealer.to} onClick={() => window.scrollTo({ top: 0 })} className={badgeClass}>
      {content}
    </Link>
  ) : (
    <span className={`${badgeClass} cursor-default`}>{content}</span>
  )
}

export default function Footer() {
  const visibleDealers = dealers.filter((d) => !d.brand || isBrandActive(d.brand))

  return (
    <footer className="bg-lag-dark text-white">
      {/* logo */}
      <div className="mx-auto w-[92%] max-w-[1180px] pt-10">
        <Reveal direction="right">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0 })}
            aria-label="LausAutoGroup home"
            className="inline-block transition-transform duration-300 hover:scale-105"
          >
            <img src={logo} alt="LausAutoGroup" className="h-14 w-auto md:h-16" />
          </Link>
        </Reveal>
        <div className="mt-5 h-px w-full bg-[#3a3d48]" />
      </div>

      <div className="mx-auto w-[92%] max-w-[1180px] py-10">
        {/* dealer links */}
        <Reveal direction="left">
          <div className="mb-4 flex items-center gap-3">
            <h3 className="text-xl">Dealer Links</h3>
            <span className="rounded-full bg-lag-red px-2.5 py-0.5 text-xs font-bold">
              {visibleDealers.length}
            </span>
          </div>
          <div className="mb-1 h-[3px] w-12 rounded bg-lag-red" />
        </Reveal>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {visibleDealers.map((d, i) => (
            <Reveal key={d.label} direction="zoom" delay={(i % 6) * 70}>
              <DealerBadge dealer={d} />
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal direction="up">
        <div className="border-t border-[#3a3d48] py-7 text-center text-sm">
          Copyright © 2026 LausAutoGroup All Rights Reserved.
        </div>
      </Reveal>
    </footer>
  )
}