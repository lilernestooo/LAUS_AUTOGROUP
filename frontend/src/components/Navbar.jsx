import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SearchModal } from './SearchBox'
import { isBrandActive } from '../config/brands'
import logo from '../assets/logo/LAG_WhiteRed_Logo.png'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about', sub: [{ label: 'Awards & Recognitions', to: '/awards' }] },
  {
    label: 'Auto Brand',
    match: '/brands', // stays highlighted on every /brands/... page
    sub: [
      { label: 'BAIC', to: '/brands/baic' },
      { label: 'BMW', to: '/brands/bmw' },
      { label: 'Carmix', to: '/brands/carmix' },
      { label: 'Changhe', to: '/brands/changhe', brand: 'changhe' },
      { label: 'Chery', to: '/brands/chery' },
      { label: 'Chevrolet', to: '/brands/chevrolet' },
      { label: 'Ford', to: '/brands/ford' },
      { label: 'Foton', to: '/brands/foton' },
      { label: 'FUSO', to: '/brands/fuso' },
      { label: 'Geely', to: '/brands/geely', brand: 'geely' },
      { label: 'Haima', to: '/brands/haima', brand: 'haima' },
      { label: 'Hyundai', children: [{ label: 'Passenger Cars', to: '/brands/hyundai-passenger-cars' }, { label: 'Trucks and Buses', to: '/brands/hyundai-trucks-and-buses' }] },
      { label: 'iCAUR', comingSoon: true },
      { label: 'Jetour', to: '/brands/jetour' },
      //{ label: 'Jeep', to: '/brands/jeep' },
      { label: 'Kia', to: '/brands/kia' },
      { label: 'Lynk & Co', to: '/brands/lynk&co' },
      { label: 'Mazda', to: '/brands/mazda' },
      { label: 'MINI', to: '/brands/mini' },
      { label: 'Mitsubishi', to: '/brands/mitsubishi' },
      { label: 'Omoda & Jaecoo', to: '/brands/omoda' },
      //{ label: 'Peugeot', to: '/brands/peugeot' },
      //'Piaggio APE',
      { label: 'Suzuki', to: '/brands/suzuki' },
      //{ label: 'Volkswagen', to: '/brands/volkswagen' },
    ],
  },
  { label: 'Auto Partners', to: '/auto-partners' },
  {
    label: 'News and Events',
    to: '/news',
    sub: [{ label: 'Latest News', to: '/news' }, { label: 'Special Offers', to: '/special-offers' }],
  },
  {
    label: 'Contact Us',
    to: '/contact-us',
    sub: [
      { label: 'Find a Dealer', to: '/find-a-dealer' },
      { label: 'Careers', to: 'https://careers.lausgroup.com.ph/', external: true },
    ],
  },
]

const scrollbar =
  '[scrollbar-color:#fff_#171717] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white [&::-webkit-scrollbar-track]:bg-neutral-900'

const itemClass =
  'block border-b border-l-2 border-b-neutral-800 border-l-transparent px-4 py-2.5 text-sm tracking-wide text-neutral-200 transition-all duration-200 hover:border-l-lag-red hover:bg-neutral-800 hover:pl-6 hover:text-white'

const focusRing = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white'

const isActiveLink = (l, pathname) =>
  l.to === pathname ||
  (l.match && pathname.startsWith(l.match)) ||
  l.sub?.some((s) => s.to === pathname)

/* Real page -> <Link>, placeholder -> plain <a href="#"> */
function A({ to = '#', children, ...props }) {
  if (to.startsWith('/')) {
    return (
      <Link to={to} {...props}>
        {children}
      </Link>
    )
  }
  const isWeb = /^https?:\/\//i.test(to)
  return (
    <a href={to} {...(isWeb ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props}>
      {children}
    </a>
  )
}

/* ---------- DESKTOP DROPDOWN ITEM ---------- */
function DropItem({ item, onNavigate }) {
  const [expanded, setExpanded] = useState(false)

  if (item.comingSoon) {
    return (
      <li>
        <button
          type="button"
          onClick={() => {
            setExpanded(true)
            setTimeout(() => setExpanded(false), 2000)
          }}
          className={`${itemClass} flex w-full cursor-pointer items-center justify-between text-left`}
        >
          {item.label}
          {expanded && (
            <span className="rounded-full bg-lag-red px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
              Coming soon
            </span>
          )}
        </button>
      </li>
    )
  }

  if (!item.children) {
    return (
      <li>
        <A to={item.to} onClick={onNavigate} className={itemClass}>
          {item.label}
        </A>
      </li>
    )
  }

  return (
    <li onMouseEnter={() => setExpanded(true)} onMouseLeave={() => setExpanded(false)}>
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className={`${itemClass} flex w-full cursor-pointer items-center justify-between text-left ${expanded ? 'border-l-lag-red bg-neutral-800 text-white' : ''}`}
      >
        {item.label}
        <span className={`text-base transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}>▸</span>
      </button>
      {expanded && (
        <ul className="bg-neutral-950">
          {item.children.map((c) => (
            <li key={c.label}>
              <A
                to={c.to}
                onClick={onNavigate}
                className="block border-b border-neutral-800 py-2.5 pr-4 pl-8 text-[13px] tracking-wide text-neutral-300 transition-colors hover:bg-lag-red hover:text-white"
              >
                {c.label}
              </A>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

/* ---------- MOBILE: one tile inside an open section ---------- */
function MobileItem({ item, pathname, onNavigate }) {
  const tile = (to) =>
    `flex min-h-12 items-center rounded-md px-3 py-2 text-sm ${focusRing} ${
      to === pathname ? 'bg-lag-red font-semibold text-white' : 'bg-neutral-900 text-neutral-100 active:bg-neutral-700'
    }`

  if (item.comingSoon) {
    return (
      <li className="flex min-h-12 items-center justify-between gap-2 rounded-md border border-neutral-800 px-3 text-sm text-neutral-400">
        {item.label}
        <span className="text-[11px]">Coming soon</span>
      </li>
    )
  }

  if (item.children) {
    return (
      <li className="col-span-full">
        <p className="px-1 pt-2 pb-1.5 text-sm text-neutral-400">{item.label}</p>
        <ul className="grid grid-cols-2 gap-2">
          {item.children.map((c) => (
            <MobileItem key={c.label} item={c} pathname={pathname} onNavigate={onNavigate} />
          ))}
        </ul>
      </li>
    )
  }

  return (
    <li>
      <A to={item.to} onClick={onNavigate} className={tile(item.to)}>
        {item.label}
      </A>
    </li>
  )
}

/* ---------- MOBILE MENU (full screen below the header) ---------- */
function MobileMenu({ items, pathname, onNavigate, scrolled }) {
  // start with the section of the current page already open
  const [openLabel, setOpenLabel] = useState(
    () => items.find((l) => l.sub && isActiveLink(l, pathname))?.label ?? null
  )

  return (
    <nav
      id="mobile-menu"
      className={`absolute inset-x-0 top-full flex flex-col bg-black lg:hidden ${
        scrolled ? 'h-[calc(100dvh-64px)]' : 'h-[calc(100dvh-86px)]'
      }`}
    >
      <ul className="flex-1 overflow-y-auto overscroll-contain border-t border-neutral-800 pb-[env(safe-area-inset-bottom)]">
        {items.map((l) => {
          const expanded = openLabel === l.label
          const toggle = () => setOpenLabel(expanded ? null : l.label)
          const rowClass = `flex min-h-14 flex-1 items-center border-l-4 pr-4 pl-4 text-left text-base font-medium text-white ${focusRing} ${
            isActiveLink(l, pathname) ? 'border-l-lag-red' : 'border-l-transparent'
          }`
          const chevron = (
            <svg
              aria-hidden
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`transition-transform duration-200 motion-reduce:transition-none ${expanded ? 'rotate-180' : ''}`}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          )

          return (
            <li key={l.label} className="border-b border-neutral-800">
              <div className="flex">
                {/* no page of its own: the whole row opens the section */}
                {l.sub && !l.to ? (
                  <button type="button" onClick={toggle} aria-expanded={expanded} className={`${rowClass} justify-between`}>
                    {l.label}
                    {chevron}
                  </button>
                ) : (
                  <>
                    <A to={l.to} onClick={onNavigate} className={rowClass}>
                      {l.label}
                    </A>
                    {l.sub && (
                      <button
                        type="button"
                        onClick={toggle}
                        aria-expanded={expanded}
                        aria-label={`Show more under ${l.label}`}
                        className={`grid w-16 place-items-center border-l border-neutral-800 text-white ${focusRing}`}
                      >
                        {chevron}
                      </button>
                    )}
                  </>
                )}
              </div>

              {expanded && (
                <ul className={`grid gap-2 px-3 pt-1 pb-4 ${l.match ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {l.sub.map((s) => (
                    <MobileItem key={s.label} item={s} pathname={pathname} onNavigate={onNavigate} />
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>

    </nav>
  )
}

function SearchButton({ onClick }) {
  return (
    <button
      type="button"
      aria-label="Search"
      onClick={onClick}
      className="grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-all duration-200 hover:bg-lag-red lg:h-10 lg:w-10 lg:hover:scale-110"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
    </button>
  )
}

/* ---------- NAVBAR ---------- */
export default function Navbar() {
  const [open, setOpen] = useState(false) // mobile menu
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()

  // drop brands that are switched off (see src/config/brands.js)
  const visibleLinks = links.map((l) =>
    l.sub ? { ...l, sub: l.sub.filter((s) => !s.brand || isBrandActive(s.brand)) } : l
  )

  const closeMenu = () => setOpen(false)
  const openSearch = () => {
    setSearchOpen(true)
    closeMenu()
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // while the mobile menu is open: lock page scroll, close on Escape, Back, or desktop width
  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (e) => e.key === 'Escape' && close()
    const desktop = window.matchMedia('(min-width: 1024px)')
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    window.addEventListener('popstate', close)
    desktop.addEventListener('change', close)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('popstate', close)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 bg-black transition-all duration-300 ${
        scrolled ? 'h-[64px] shadow-lg shadow-black/40' : 'h-[86px]'
      }`}
    >
      <div className="mx-auto flex h-full w-[94%] max-w-[1280px] items-center justify-between gap-6">
        {/* logo */}
        <Link to="/" onClick={closeMenu} className="shrink-0">
          <img
            src={logo}
            alt="LausAutoGroup"
            className={`block transition-all duration-300 ${scrolled ? 'h-10' : 'h-12 lg:h-14'}`}
          />
        </Link>

        {/* mobile: search + burger */}
        <div className="flex items-center gap-1 lg:hidden">
          <SearchButton onClick={openSearch} />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`grid h-11 w-11 cursor-pointer place-items-center text-white ${focusRing}`}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M3 6h18M3 12h18M3 18h18'} />
            </svg>
          </button>
        </div>

        {/* desktop menu */}
        <nav className="hidden lg:ml-auto lg:block">
          <ul className="flex items-center gap-1">
            {visibleLinks.map((l) => {
              const isActive = isActiveLink(l, pathname)
              return (
                <li key={l.label} className="group relative">
                  <A
                    to={l.to}
                    className="relative flex h-11 items-center gap-1.5 px-3.5 text-[13px] font-medium tracking-wide text-white xl:px-4"
                  >
                    {l.label}
                    {l.sub && (
                      <span className="text-xs transition-transform duration-200 group-hover:rotate-180">▾</span>
                    )}
                    {/* red bar that slides in from the left */}
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-lag-red shadow-[0_0_12px_rgba(224,0,0,0.7)] transition-transform duration-300 ease-out ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </A>

                  {l.sub && (
                    <ul
                      className={`invisible absolute top-full left-1/2 max-h-[340px] min-w-[230px] -translate-x-1/2 translate-y-2 overflow-y-auto border-t-2 border-lag-red bg-neutral-900 opacity-0 shadow-2xl shadow-black/70 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 ${scrollbar}`}
                    >
                      {l.sub.map((s) => (
                        <DropItem key={s.label} item={s} />
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
            <li>
              <SearchButton onClick={openSearch} />
            </li>
          </ul>
        </nav>
      </div>

      {open && (
        <MobileMenu
          items={visibleLinks}
          pathname={pathname}
          onNavigate={closeMenu}
          scrolled={scrolled}
        />
      )}
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </header>
  )
}