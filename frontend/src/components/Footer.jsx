import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo/LAG_WhiteRed_Logo.png'

/* Same routes as the navbar. A link without "to" is a placeholder until its page exists. */
const dealers = [
  { label: 'BMW', to: '/brands/bmw' },
  { label: 'Carmix', to: '/brands/carmix' },
  { label: 'Changhe', to: '/brands/changhe' },
  { label: 'Chevrolet', to: '/brands/chevrolet' },
  { label: 'Chery', to: '/brands/chery' },
  { label: 'Ford', to: '/brands/ford' },
  { label: 'Foton', to: '/brands/foton' },
  { label: 'Fuso', to: '/brands/fuso' },
  { label: 'Geely', to: '/brands/geely' },
  { label: 'Haima', to: '/brands/haima' },
  { label: 'Hyundai Passenger Cars', to: '/brands/hyundai-passenger-cars' },
  { label: 'Hyundai Trucks and Buses', to: '/brands/hyundai-trucks-and-buses' },
  { label: 'Jeep', to: '/brands/jeep' },
  { label: 'Kia', to: '/brands/kia' },
  { label: 'Mazda', to: '/brands/mazda' },
  { label: 'MINI', to: '/brands/mini' },
  { label: 'Mitsubishi', to: '/brands/mitsubishi' },
  { label: 'Peugeot', to: '/brands/peugeot' },
  { label: 'Piaggio APE' }, // no page yet (also hidden in the navbar)
  { label: 'Suzuki', to: '/brands/suzuki' },
  { label: 'Volkswagen', to: '/brands/volkswagen' },
]

const badgeClass =
  'group inline-flex items-center gap-2 rounded-full border border-white/15 bg-lag-darker py-2 pr-4 pl-3 text-sm font-medium tracking-wide text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-lag-red hover:bg-lag-red hover:shadow-lg hover:shadow-lag-red/30'

function DealerBadge({ dealer }) {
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

  return dealer.to ? (
    <Link to={dealer.to} onClick={() => window.scrollTo({ top: 0 })} className={`${badgeClass} animate-slide-in`}>
      {content}
    </Link>
  ) : (
    <span className={`${badgeClass} animate-slide-in cursor-default`}>{content}</span>
  )
}

export default function Footer() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const results = q ? dealers.filter((d) => d.label.toLowerCase().includes(q)) : []

  return (

    <footer className="bg-lag-dark text-white">
      {/* logo */}
      <div className="mx-auto w-[92%] max-w-[1180px] pt-10">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0 })}
          aria-label="LausAutoGroup home"
          className="inline-block transition-transform duration-300 hover:scale-105"
        >
          <img src={logo} alt="LausAutoGroup" className="h-14 w-auto md:h-16" />
        </Link>
        <div className="mt-5 h-px w-full bg-[#3a3d48]" />
      </div>

      <div className="mx-auto w-[92%] max-w-[1180px] py-10">
        {/* search (dealer brands only) */}
        <h3 className="mb-4 text-xl">Search for:</h3>
        <div className="relative w-full max-w-xl">
          <svg
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-neutral-400"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for dealer brands"
            aria-label="Search for dealer brands"
            className="w-full bg-white py-3.5 pr-11 pl-11 text-sm text-neutral-800 outline-none transition-shadow placeholder:text-neutral-400 focus:ring-2 focus:ring-lag-red"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 grid h-6 w-6 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-neutral-500 transition-colors hover:bg-lag-red hover:text-white"
            >
              ✕
            </button>
          )}
        </div>

        {/* dealer links: matching brands show up as badges */}
        <div className="mt-10 mb-4 flex items-center gap-3">
          <h3 className="text-xl">Dealer Links</h3>
          {q && results.length > 0 && (
            <span className="rounded-full bg-lag-red px-2.5 py-0.5 text-xs font-bold">
              {results.length}
            </span>
          )}
        </div>
        <div className="mb-1 h-[3px] w-12 rounded bg-lag-red" />

        <div className="mt-5 flex min-h-[48px] flex-wrap items-center gap-3" aria-live="polite">
          {!q && (
            <p className="text-sm text-neutral-400">
              Type a brand name above (e.g. BMW, Ford, Kia) to find its dealer page.
            </p>
          )}
          {results.map((d) => (
            <DealerBadge key={d.label} dealer={d} />
          ))}
          {q && results.length === 0 && (
            <p className="text-sm text-neutral-400">No dealer brand found for “{query.trim()}”.</p>
          )}
        </div>
      </div>

      <div className="border-t border-[#3a3d48] py-7 text-center text-sm">
        Copyright © 2026 LausAutoGroup All Rights Reserved.
      </div>
    </footer>
  )
}