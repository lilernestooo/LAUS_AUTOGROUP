import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import FacebookPage from '../../components/FacebookPage'

/* BAIC photos AND the logo: put them in src/assets/baic/ (banners and brand folders also work).
   Files are found by file name only, capital letters don't matter */
const images = import.meta.glob(
    [
        '../../assets/baic/*.{jpg,jpeg,png,webp}',
        '../../assets/banners/*.{jpg,jpeg,png,webp}',
        '../../assets/brand/*.{jpg,jpeg,png,webp}',
    ],
    { eager: true, import: 'default' }
)
// ignore capital letters, spaces, dashes and underscores when matching file names
const norm = (s) => s.toLowerCase().replace(/[\s_-]+/g, '')
const byFile = Object.fromEntries(
    Object.entries(images).map(([path, url]) => [norm(path.split('/').pop()), url])
)
const getImg = (name) => (name ? byFile[norm(name)] : undefined)

/* ---------- DATA ---------- */
const brand = {
    name: 'BAIC',
    logo: 'Baic.png', // save your BAIC logo with this name (shows the text "BAIC" until then)
    website: null, // e.g. { label: 'www.baic.com.ph', href: 'https://www.baic.com.ph' }
    inquireHref: '/baic-contact-us',
    privacyHref: null, // e.g. '/baic-data-privacy-notice'
    categories: [], // empty: only the "All Models" button shows

    models: [
        { name: 'B30 4x4', image: 'b30_4x4.jpg' },
        { name: 'B30 4x2', image: 'b30_4x2.jpg' },
    ],
    /* facebook: live Facebook page URL (leave out if the dealer has none)
       fbHeight: rendered height (360 = full card, 150 = compact card) */
    dealers: [
        {
            name: 'BAIC Bacolor',
            address: ['Jose Abad Santos Avenue, Cabalantian, Bacolor Pampanga 2001, Bacolor, Philippines, 2001'],
            phones: [
               //{ label: 'Hotline:', numbers: ['0917 189 2242'] },
                { label: 'Contact No:', numbers: ['0920 972 9027'] },
                //{ label: 'Email:', numbers: ['jcdiaz@lausgroup.com.ph'] },
            ],
        facebook: 'https://www.facebook.com/BAICBacolor',
        fbHeight: 360,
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
const MailIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
    </svg>
)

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
// extension notes ("Local 108") are plain text, not phone links
const isPhone = (n) => n.replace(/\D/g, '').length >= 7

/* ---------- MODEL CARD ---------- */
function ModelCard({ model, to, onZoom }) { 
    const src = getImg(model.image)

    const card = (
        <div className="group">
            <div className="relative overflow-hidden bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/5 transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.3)]">
                {src ? (
                    <img
                        src={src}
                        alt={model.name}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-contain p-1 transition duration-700 group-hover:scale-105 md:p-2"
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

    // models with a detail page are links, the others open the zoom view
    return to ? (
        <Link to={to} className="block outline-none focus-visible:ring-2 focus-visible:ring-lag-red">
            {card}
        </Link>
    ) : (
        <button
            type="button"
            onClick={() => onZoom?.(model)}
            aria-label={`View ${model.name} larger`}
            className="block w-full cursor-zoom-in text-left outline-none focus-visible:ring-2 focus-visible:ring-lag-red"
        >
            {card}
        </button>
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

                    {dealer.phones.map((group, gi) => {
                        // a group labelled "Email:" gets the mail icon and a mailto link
                        const isEmail = /^e-?mail/i.test(group.label)
                        return (
                            <InfoRow
                                key={`${group.label}-${gi}`}
                                icon={isEmail ? <MailIcon /> : <PhoneIcon />}
                                label={isEmail ? 'E-mail' : group.label.replace(':', '')}
                            >
                                {(group.numbers ?? []).map((n) =>
                                    isEmail ? (
                                        <a
                                            key={n}
                                            href={`mailto:${n}`}
                                            className="block text-[13px] font-medium text-[#222] transition-colors [overflow-wrap:anywhere] hover:text-lag-red"
                                        >
                                            {n}
                                        </a>
                                    ) : isPhone(n) ? (
                                        <a
                                            key={n}
                                            href={telHref(n)}
                                            className="block font-medium text-[#222] transition-colors hover:text-lag-red"
                                        >
                                            {n}
                                        </a>
                                    ) : (
                                        <span key={n} className="block">
                                            {n}
                                        </span>
                                    )
                                )}
                            </InfoRow>
                        )
                    })}

                    {dealer.hours &&
                        dealer.hours.map((h) => (
                            <InfoRow key={h.label} icon={<ClockIcon />} label={h.label.replace(':', '')}>
                                {h.lines.map((line) => (
                                    <span key={line} className="block">
                                        {line}
                                    </span>
                                ))}
                            </InfoRow>
                        ))}
                </div>
            </Reveal>

            {/* live facebook page embed (only when the dealer has a link) */}
            {dealer.facebook && (
                <Reveal direction="up" delay={150}>
                    <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-[0_6px_24px_-10px_rgba(0,0,0,0.25)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] hover:ring-lag-red/40">
                        <FacebookPage
                            href={dealer.facebook}
                            title={`${dealer.name} Facebook Page`}
                            height={dealer.fbHeight || 340}
                        />
                    </div>
                </Reveal>
            )}
        </div>
    )
}

/* ---------- ZOOM VIEW ---------- */
function Lightbox({ models, index, onChange, onClose }) {
    const model = models[index]
    const src = getImg(model.image)
    const total = models.length
    const touchX = useRef(null)

    const go = (d) => onChange((index + d + total) % total)

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowLeft') go(-1)
            if (e.key === 'ArrowRight') go(1)
        }
        window.addEventListener('keydown', onKey)
        const prev = document.body.style.overflow
        document.body.style.overflow = 'hidden' // stop the page scrolling behind
        return () => {
            window.removeEventListener('keydown', onKey)
            document.body.style.overflow = prev
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index, total, onClose])

    // swipe: finger or mouse drag, needs at least 50px to count
    const onPointerDown = (e) => {
        touchX.current = e.clientX
    }
    const onPointerUp = (e) => {
        if (touchX.current === null) return
        const dx = e.clientX - touchX.current
        touchX.current = null
        if (dx > 50) go(-1)
        else if (dx < -50) go(1)
    }

    const arrow =
        'absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/50 text-2xl text-white transition-colors duration-200 hover:bg-lag-red md:h-12 md:w-12'

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={model.name}
            onClick={onClose}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 p-4"
        >
            {/* close */}
            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation()
                    onClose()
                }}
                aria-label="Close"
                className="absolute top-4 right-4 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-black/50 text-3xl leading-none text-white transition-colors duration-200 hover:bg-lag-red"
            >
                ×
            </button>

            {/* arrows */}
            {total > 1 && (
                <>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation()
                            go(-1)
                        }}
                        aria-label="Previous photo"
                        className={`${arrow} left-3 md:left-6`}
                    >
                        ❮
                    </button>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation()
                            go(1)
                        }}
                        aria-label="Next photo"
                        className={`${arrow} right-3 md:right-6`}
                    >
                        ❯
                    </button>
                </>
            )}

            <figure
                onClick={(e) => e.stopPropagation()}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (touchX.current = null)}
                className="w-full max-w-4xl touch-pan-y select-none"
            >
                <img
                    key={model.image}
                    src={src}
                    alt={model.name}
                    draggable="false"
                    className="max-h-[80vh] w-full rounded bg-white object-contain"
                />
                <figcaption className="mt-3 text-center text-sm font-medium text-white">
                    {model.name}
                    {total > 1 && <span className="ml-2 text-white/60">{index + 1} / {total}</span>}
                </figcaption>
            </figure>
        </div>
    )
}

/* ---------- THE PAGE ---------- */
export default function Baic() {
    // starts on "All Models" (everything shown); click a category to filter, click "All Models" to show everything again
    const [active, setActive] = useState(ALL)
    const [zoomed, setZoomed] = useState(null) // position of the open photo, null = closed
    const logo = getImg(brand.logo)

    const shown = active === ALL ? brand.models : brand.models.filter((m) => [].concat(m.category).includes(active))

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
                                        className="h-16 max-w-full object-contain brightness-0 md:h-24"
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
                                <div className="md:bg-transparent">
                                    <ul className="flex overflow-x-auto md:block md:overflow-visible">
                                        {[ALL, ...(brand.categories ?? [])].map((c) => (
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
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div key={active} className="min-h-[300px] p-3 md:p-4">
                                    {shown.length === 0 ? (
                                        <p className="py-16 text-center text-[#888]">No models in this category yet.</p>
                                    ) : (
                                        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 md:gap-y-10 xl:grid-cols-3">
                                            {shown.map((m, i) => (
                                                <Reveal key={m.name} direction="zoom" delay={(i % 3) * 100}>
                                                    <ModelCard
                                                        model={m}
                                                        to={m.slug ? `/brands/baic/${m.slug}` : null}
                                                        onZoom={() => setZoomed(i)}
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
                                {brand.website && (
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
                                )}
                                <p>
                                    Actual unit may vary from photo. Specifications &amp; colors are subject to
                                    change without prior notice.
                                </p>
                                {brand.privacyHref && (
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
                                )}
                            </div>
                        </Reveal>
                    </div>
                    <aside className="lg:col-span-3 lg:border-l lg:border-neutral-200 lg:pl-4">
                        <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-x-hidden lg:overflow-y-auto lg:p-2 [scrollbar-color:#b5b5b5_#e5e5e5] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:bg-neutral-400 [&::-webkit-scrollbar-thumb:hover]:bg-neutral-500 [&::-webkit-scrollbar-track]:bg-neutral-200">
                            {brand.dealers.map((d, i) => (
                                <DealerBlock key={d.name} dealer={d} first={i === 0} />
                            ))}
                        </div>
                    </aside>
                </div>
            </section>

            {zoomed !== null && (
                <Lightbox
                    models={shown}
                    index={zoomed}
                    onChange={setZoomed}
                    onClose={() => setZoomed(null)}
                />
            )}
        </main>
    )
}