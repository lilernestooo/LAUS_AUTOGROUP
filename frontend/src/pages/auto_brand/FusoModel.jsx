import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../../components/Reveal'

/* Finds images by file name only (any capital letters), folder: src/assets/fuso */
const modelImages = import.meta.glob('../../assets/fuso/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default',
})
const modelByFile = Object.fromEntries(
    Object.entries(modelImages).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getImg = (name) => modelByFile[name.split('/').pop().toLowerCase()]

/* ---------- DATA ----------
   Every file in src/data/models/fuso/<slug>.js is loaded automatically.
   The file name is the slug: fj-2528c.js opens /brands/fuso/fj-2528c */
const modelData = import.meta.glob('../../data/models/fuso/*.js', {
    eager: true,
    import: 'default',
})
const details = Object.fromEntries(
    Object.entries(modelData).map(([path, data]) => [path.split('/').pop().replace('.js', ''), data])
)

const TABS = [
    {
        label: 'Overview',
        icon: <path d="M12 8h.01M11 12h1v5h1M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" />,
    },
    {
        label: 'Vehicle Specifications',
        icon: <path d="M4 6h16M4 12h16M4 18h10" />,
    },
    {
        label: 'Other Variants',
        icon: <path d="M4 7h7v7H4zM13 10h7v7h-7zM8 14v3h5" />,
    },
]

function CarViewer({
    src,
    alt,
    scene,
    shadowOrigin,
    shadowSquash,
    shadowSkew,
    shadowRotate,
    shadowLift,
    carRotate,
    carScale,
    noShadow,
    noBlend,
}) {
    // find where the truck really touches the ground by reading the PNG's pixels
    const [autoOrigin, setAutoOrigin] = useState(null)
    useEffect(() => {
        setAutoOrigin(null)
        if (!src || !/\.png/i.test(src)) return
        const img = new Image()
        img.onload = () => {
            try {
                const w = img.naturalWidth
                const h = img.naturalHeight
                const canvas = document.createElement('canvas')
                canvas.width = w
                canvas.height = h
                const ctx = canvas.getContext('2d')
                ctx.drawImage(img, 0, 0)
                const px = ctx.getImageData(0, 0, w, h).data
                const solid = (x, y) => px[(y * w + x) * 4 + 3] > 60

                // lowest row that has any solid pixel
                let bottom = -1
                for (let y = h - 1; y >= 0 && bottom < 0; y--) {
                    for (let x = 0; x < w; x++) {
                        if (solid(x, y)) {
                            bottom = y
                            break
                        }
                    }
                }
                if (bottom < 0) return

                // average x of the lowest few rows = the near front tire
                let sum = 0
                let n = 0
                for (let y = Math.max(0, bottom - 4); y <= bottom; y++) {
                    for (let x = 0; x < w; x++) {
                        if (solid(x, y)) {
                            sum += x
                            n++
                        }
                    }
                }
                setAutoOrigin(`${((sum / n / w) * 100).toFixed(1)}% ${(((bottom + 1) / h) * 100).toFixed(1)}%`)
            } catch {
                /* if the pixels can't be read, the fallback below is used */
            }
        }
        img.src = src
    }, [src])

    // scene photo (car on a street): show it as a framed picture, no glow or ground shadow
    if (scene) {
        return (
            <div className="mx-auto max-w-4xl">
                {src ? (
                    <img
                        src={src}
                        alt={alt}
                        draggable={false}
                        className="w-full rounded-xl shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)] ring-1 ring-black/10"
                    />
                ) : (
                    <div className="flex aspect-[16/9] items-center justify-center rounded bg-neutral-200 text-neutral-500">
                        Car image missing
                    </div>
                )}
            </div>
        )
    }

    // shadow made from the truck's own outline (needs a transparent PNG)
    const tilt = parseFloat(shadowRotate ?? '-8') || 0 // slope of the ground line through the tires
    const squash = shadowSquash ?? 0.18 // how flat the shadow lies
    const skew = shadowSkew ?? '12deg' // pushes the shadow right (light from upper left)
    const lift = shadowLift ?? 6 // moves the shadow up, in % of the image height
    const flat = (k) => `translateY(${-lift}%) rotate(${tilt}deg) skewX(${skew}) scaleY(${-k}) rotate(${-tilt}deg)`
    const origin = shadowOrigin || autoOrigin // manual value wins, otherwise the detected one
    const useShadow = !noShadow && src && /\.png/i.test(src) && origin

    return (
        <div className="relative">
            <div className="relative mx-auto flex h-72 max-w-5xl items-center justify-center md:h-[34rem]">
                {/* soft glow behind the car */}
                <div className="pointer-events-none absolute h-64 w-3/4 rounded-full bg-lag-red/10 blur-3xl" />

                {/* car */}
                <div
                    className="relative w-full max-w-3xl"
                    style={carScale ? { zoom: carScale } : undefined}
                >
                    {useShadow && (
                        <>
                            {/* soft cast shadow */}
                            <img
                                src={src}
                                alt=""
                                aria-hidden="true"
                                draggable={false}
                                className="pointer-events-none absolute top-0 left-0 w-full select-none"
                                style={{
                                    transformOrigin: origin,
                                    transform: flat(squash),
                                    filter: 'brightness(0) blur(6px)',
                                    opacity: 0.3,
                                }}
                            />
                            {/* tight dark contact shadow */}
                            <img
                                src={src}
                                alt=""
                                aria-hidden="true"
                                draggable={false}
                                className="pointer-events-none absolute top-0 left-0 w-full select-none"
                                style={{
                                    transformOrigin: origin,
                                    transform: flat(squash * 0.3),
                                    filter: 'brightness(0) blur(2px)',
                                    opacity: 0.55,
                                }}
                            />
                        </>
                    )}
                    {src ? (
                        <img
                            src={src}
                            alt={alt}
                            draggable={false}
                            style={carRotate ? { rotate: carRotate, transformOrigin: 'bottom center' } : undefined}
                            className={`relative w-full ${noBlend ? '' : 'mix-blend-multiply'}`}
                        />
                    ) : (
                        <div className="flex aspect-[16/9] items-center justify-center rounded bg-neutral-200 text-neutral-500">
                            Car image missing
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
/* ---------- TAB PANEL (shown under the tab buttons) ---------- */
function TabPanel({ eyebrow, title, children }) {
    return (
        <div
            role="tabpanel"
            aria-label={title}
            className="animate-slide-in overflow-hidden border-t-4 border-lag-red bg-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.25)] ring-1 ring-black/5"
        >
            {/* heading */}
            <div className="flex items-center gap-3 border-b border-neutral-200 bg-[#23252e] px-5 py-4 md:px-7">
                <span className="h-8 w-1 rounded bg-lag-red" />
                <div>
                    <p className="text-[11px] font-bold tracking-[0.3em] text-white/60 uppercase">{eyebrow}</p>
                    <h3 className="text-lg font-semibold text-white md:text-xl">{title}</h3>
                </div>
            </div>

            {/* content (scrolls inside the panel when it is long) */}
            <div className="max-h-[34rem] overflow-y-auto bg-[#f4f4f5] p-5 md:p-7 [scrollbar-color:#b5b5b5_#e5e5e5] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:bg-neutral-400 [&::-webkit-scrollbar-thumb:hover]:bg-neutral-500 [&::-webkit-scrollbar-track]:bg-neutral-200">
                {children}
            </div>
        </div>
    )
}

function SpecsContent({ specs }) {
    return (
        <div className="space-y-8">
            {specs.map((variant, vi) => {
                // "rows" style and "groups" style both become the same table
                const sections = variant.groups || [{ title: null, rows: variant.rows }]

                return (
                    <section key={`${variant.name || 'specs'}-${vi}`}>
                        {/* variant label (skipped when the car has no model name) */}
                        {variant.name && (
                            <div className="mb-5 flex items-center gap-3">
                                <span className="rounded-sm bg-lag-dark px-3 py-1.5 text-xs font-bold tracking-wider text-white uppercase">
                                    Model
                                </span>
                                <h4 className="text-lg font-semibold text-lag-dark">{variant.name}</h4>
                                <span className="h-px flex-1 bg-neutral-300" />
                            </div>
                        )}

                        {/* one table for everything */}
                        <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5">
                            {sections.map((g) => (
                                <div key={g.title || 'rows'}>
                                    {g.title && (
                                        <h5 className="flex items-center gap-2 border-y border-neutral-200 bg-neutral-100 px-4 py-2 text-xs font-bold tracking-[0.15em] text-lag-dark uppercase first:border-t-0">
                                            <span className="h-3.5 w-1 rounded bg-lag-red" />
                                            {g.title}
                                        </h5>
                                    )}
                                    <dl>
                                        {g.rows.map(([label, value], ri) => (
                                            <div
                                                key={`${label}-${ri}`}
                                                className={`flex flex-col gap-1 px-4 py-3 text-[13px] transition-colors hover:bg-neutral-100 sm:grid sm:grid-cols-[15rem_1fr] sm:gap-6 ${ri % 2 ? 'bg-[#fafafa]' : 'bg-white'
                                                    }`}
                                            >
                                                <dt className="text-[#777]">{label}</dt>
                                                <dd className="min-w-0 text-[#222] sm:text-right">
                                                    {String(value).includes('\n') ? (
                                                        <ul className="list-disc space-y-1.5 pl-5 text-left font-normal text-[#555] marker:text-lag-red">
                                                            {String(value)
                                                                .split('\n')
                                                                .map((line, li) =>
                                                                    line.startsWith('¹') ? (
                                                                        <li key={li} className="-ml-5 list-none pt-1 text-xs text-[#888]">
                                                                            {line}
                                                                        </li>
                                                                    ) : (
                                                                        <li key={li}>{line}</li>
                                                                    )
                                                                )}
                                                        </ul>
                                                    ) : (
                                                        <span
                                                            className={
                                                                String(value).length > 80
                                                                    ? 'block text-left leading-6 text-[#555]'
                                                                    : 'font-semibold'
                                                            }
                                                        >
                                                            {value}
                                                        </span>
                                                    )}
                                                </dd>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            ))}
                        </div>
                    </section>
                )
            })}
        </div>
    )
}

/* ---------- THE PAGE ---------- */
function ModelPage({ data }) {
    const [open, setOpen] = useState(0) // index of the active tab (0 = Overview)
    const src = data.images.map(getImg).find(Boolean)

    return (
        <main className="overflow-x-clip">
            <section className="relative bg-[#fcfcfc] pt-8 pb-20 md:pt-10 md:pb-24">
                <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
                <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

                <div className="relative mx-auto max-w-6xl px-6">
                    {/* top buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <Reveal direction="right">
                            <Link
                                to={data.backTo}
                                className="group relative inline-flex items-center gap-2 overflow-hidden border-2 border-lag-dark bg-white px-5 py-2.5 text-sm font-medium text-lag-dark transition-colors duration-500 hover:text-white"
                            >
                                <span className="absolute inset-0 -translate-x-full bg-lag-dark transition-transform duration-500 ease-out group-hover:translate-x-0" />
                                <svg className="relative transition-transform duration-300 group-hover:-translate-x-1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M19 12H5M11 6l-6 6 6 6" />
                                </svg>
                                <span className="relative">Back to Vehicle Models</span>
                            </Link>
                        </Reveal>

                        {!data.hideBrochure && (
                            <Reveal direction="left">
                                <a
                                    href={data.brochure}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="group relative inline-flex items-center gap-2 overflow-hidden border-2 border-lag-red bg-white px-5 py-2.5 text-sm font-medium text-lag-red transition-colors duration-500 hover:text-white"
                                >
                                    <span className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover:translate-x-0" />
                                    <span className="relative">Download Brochure</span>
                                    <svg className="relative transition-transform duration-300 group-hover:translate-y-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 4v12M6 12l6 6 6-6M5 21h14" />
                                    </svg>
                                </a>
                            </Reveal>
                        )}
                    </div>

                    {/* title */}
                    <div className="relative z-20">
                        <Reveal direction="down">
                            <div className="mt-8 text-center">
                                <span className="text-xs font-bold tracking-[0.3em] text-lag-red uppercase">
                                    {data.brandName}
                                </span>
                                {data.name && (
                                    <h1 className="mt-2 text-3xl font-normal text-[#222] md:text-5xl">{data.name}</h1>
                                )}
                                <div className="mx-auto mt-4 h-1 w-16 rounded bg-lag-red" />
                            </div>
                        </Reveal>
                    </div>

                    {/* car */}
                    <Reveal direction="zoom" delay={100}>
                        <div className={`${data.scene ? 'mt-8' : data.carTop || '-mt-2 md:-mt-10'} ${data.carBottom || ''}`}>
                            <CarViewer
                                src={src}
                                alt={data.name}
                                scene={data.scene}
                                shadowOrigin={data.shadowOrigin}
                                shadowSquash={data.shadowSquash}
                                shadowSkew={data.shadowSkew}
                                shadowRotate={data.shadowRotate}
                                shadowLift={data.shadowLift}
                                carRotate={data.carRotate}
                                carScale={data.carScale}
                                noShadow={data.noShadow}
                                noBlend={data.noBlend}
                            />
                        </div>
                    </Reveal>

                    {/* the three tabs: each one shows its content in the panel below */}
                    <div role="tablist" className="mt-8 grid gap-3 md:mt-10 md:grid-cols-3">
                        {TABS.map((t, i) => {
                            const active = open === i
                            return (
                                <Reveal key={t.label} direction="up" delay={i * 100}>
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        onClick={() => setOpen(i)}
                                        className={`group relative flex w-full cursor-pointer items-center justify-between gap-3 overflow-hidden border-2 px-6 py-4 text-left text-sm font-bold tracking-wide uppercase transition-colors duration-500 md:text-base ${
                                            active
                                                ? 'border-lag-red text-white'
                                                : 'border-lag-dark bg-white text-lag-dark hover:text-white'
                                        }`}
                                    >
                                        <span
                                            className={`absolute inset-0 bg-lag-red transition-transform duration-500 ease-out ${
                                                active ? 'translate-x-0' : '-translate-x-full group-hover:translate-x-0'
                                            }`}
                                        />
                                        <span className="relative flex items-center gap-3">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                {t.icon}
                                            </svg>
                                            {t.label}
                                        </span>
                                        <svg
                                            className={`relative transition-transform duration-300 ${active ? 'rotate-90' : 'group-hover:translate-x-1'}`}
                                            width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                                        >
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    </button>
                                </Reveal>
                            )
                        })}
                    </div>

                    {/* the panel for the active tab */}
                    <div className="mt-6">
                        {open === 0 && (
                            <TabPanel key="overview" eyebrow={data.name} title="Overview">
                                <div className="space-y-6">
                                    {data.overview && (
                                        <p className="border-l-4 border-lag-red bg-white p-5 text-[15px] leading-8 whitespace-pre-line text-[#666] shadow-sm md:text-base">
                                            {data.overview}
                                        </p>
                                    )}
                                    {data.overviewSpecs && <SpecsContent specs={data.overviewSpecs} />}
                                </div>
                            </TabPanel>
                        )}

                        {open === 1 && (
                            <TabPanel key="specs" eyebrow={data.name} title="Vehicle Specifications">
                                <SpecsContent specs={data.specs} />
                            </TabPanel>
                        )}

                        {open === 2 && (
                            <TabPanel key="variants" eyebrow={data.name} title="Other Variants">
                                {data.variants.length === 0 ? (
                                    <p className="bg-white p-5 font-bold text-[#666] shadow-sm">N/A</p>
                                ) : (
                                    <SpecsContent specs={data.variants} />
                                )}
                            </TabPanel>
                        )}
                    </div>
                </div>
            </section>
        </main>
    )
}

/* ---------- ROUTE ENTRY ---------- */
export default function FusoModel() {
    const { model } = useParams()
    const data = details[model]

    if (!data) {
        return (
            <main className="bg-[#fcfcfc] py-32 text-center">
                <h1 className="text-3xl font-normal text-[#222]">Model not found</h1>
                <div className="mx-auto mt-4 h-1 w-16 rounded bg-lag-red" />
                <Link to="/brands/fuso" className="mt-8 inline-block text-lag-red hover:underline">
                    Back to Vehicle Models
                </Link>
            </main>
        )
    }

    return <ModelPage key={model} data={data} />
}