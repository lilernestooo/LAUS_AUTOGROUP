import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../../components/Reveal'

/* Finds images by file name only (any capital letters), folder: src/assets/carworld */
const modelImages = import.meta.glob('../../assets/carworld/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default',
})
const modelByFile = Object.fromEntries(
    Object.entries(modelImages).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getImg = (name) => modelByFile[name.split('/').pop().toLowerCase()]

/* ---------- DATA ----------
   Every file in src/data/models/mitsubishi/<slug>.js is loaded automatically.
   The file name is the slug: mirage-g4.js opens /brands/mitsubishi/mirage-g4 */
const modelData = import.meta.glob('../../data/models/mitsubishi/*.js', {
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

function CarViewer({ src, alt, scene, shadowBottom, shadowWidth, shadowHeight, shadowShift, shadowRotate, carScale, noShadow, noBlend, imgClass }) {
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
                    {!noShadow && (
                        <div
                            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 ${shadowBottom || 'bottom-[9%]'}`}
                            style={{
                                width: shadowWidth || '60%',
                                height: shadowHeight || '5rem',
                                marginLeft: shadowShift,
                                rotate: shadowRotate,
                            }}
                        >
                            {/* soft cast shadow that fades out smoothly (no hard edge) */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        'radial-gradient(ellipse at center, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0) 72%)',
                                    filter: 'blur(6px)',
                                }}
                            />
                            {/* darker contact area under the tires */}
                            <div
                                className="absolute inset-x-[12%] top-[35%] h-[32%]"
                                style={{
                                    background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 70%)',
                                    filter: 'blur(4px)',
                                }}
                            />
                        </div>
                    )}
                    {src ? (
                        <img
                            src={src}
                            alt={alt}
                            draggable={false}
                            className={`relative w-full ${imgClass || ''} ${noBlend ? '' : 'mix-blend-multiply'} ${noShadow ? '' : /\.jpe?g/i.test(src) ? '' : 'drop-shadow-[0_6px_8px_rgba(0,0,0,0.15)]'
                                }`}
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

/* ---------- VARIANT TABLE (one column per variant; a cell can span several variants) ----------
   data: { columns: ['1.5 SX AT', ...], groups: [{ title, rows: [[label, cell, cell, ...]] }] }
   a cell is a string (spans 1 variant) or [text, span] (spans that many variants) */
function MatrixTable({ matrix }) {
    const cols = matrix.columns
    return (
        <div className="overflow-x-auto rounded-lg bg-white shadow-sm ring-1 ring-black/5">
            <table className="w-full min-w-[36rem] border-collapse text-[13px]">
                <thead>
                    <tr className="bg-lag-dark text-white">
                        <th className="px-3 py-2.5 text-left text-xs font-bold tracking-wider uppercase">Variant</th>
                        {cols.map((c) => (
                            <th key={c} className="border-l border-white/15 px-3 py-2.5 text-center text-xs font-bold whitespace-nowrap">
                                {c}
                            </th>
                        ))}
                    </tr>
                </thead>
                {matrix.groups.map((g) => (
                    <tbody key={g.title}>
                        <tr>
                            <th
                                colSpan={cols.length + 1}
                                className="border-y border-neutral-200 bg-neutral-100 px-4 py-2 text-left text-xs font-bold tracking-[0.15em] text-lag-dark uppercase"
                            >
                                <span className="mr-2 inline-block h-3.5 w-1 rounded bg-lag-red align-middle" />
                                {g.title}
                            </th>
                        </tr>
                        {g.rows.map(([label, ...cells], ri) => (
                            <tr key={`${label}-${ri}`} className={`transition-colors hover:bg-neutral-100 ${ri % 2 ? 'bg-[#fafafa]' : 'bg-white'}`}>
                                <td className="px-3 py-2.5 text-[#777]">{label}</td>
                                {cells.map((cell, ci) => {
                                    const [text, span = 1] = Array.isArray(cell) ? cell : [cell]
                                    return (
                                        <td key={ci} colSpan={span} className="border-l border-neutral-200 px-3 py-2.5 text-center font-semibold text-[#222]">
                                            {text}
                                        </td>
                                    )
                                })}
                            </tr>
                        ))}
                    </tbody>
                ))}
            </table>
        </div>
    )
}

function SpecsContent({ specs }) {
    return (
        <div className="space-y-8">
            {specs.map((variant, vi) => {
                // variant table (Kia): one column per variant
                if (variant.matrix) return <MatrixTable key={`matrix-${vi}`} matrix={variant.matrix} />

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
    // some models have no "Other Variants" tab (hideVariants: true in the data file)
    const tabs = data.hideVariants ? TABS.slice(0, 2) : TABS

    return (
        <main className="overflow-x-clip">
            <section className="relative bg-[#fcfcfc] pt-8 pb-20 md:pt-10 md:pb-24">
                <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
                <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

                <div className="relative mx-auto max-w-6xl px-6">
                    {/* top buttons */}
                    <div className="relative z-30 flex flex-wrap items-center justify-between gap-3">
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

                    {/* title (z-20 wrapper sits outside Reveal so the car's white padding tucks underneath it) */}
                    <div className="pointer-events-none relative z-20">
                        <Reveal direction="down">
                            <div className="mt-8 text-center">
                                <span className="text-xs font-bold tracking-[0.3em] text-lag-red uppercase">
                                    {data.brandName}
                                </span>
                                {data.name && (
                                    <h1 className="mx-auto mt-2 max-w-4xl text-2xl font-normal text-balance text-[#222] md:text-4xl">{data.name}</h1>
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
                                shadowBottom={data.shadowBottom}
                                shadowWidth={data.shadowWidth}
                                shadowHeight={data.shadowHeight}
                                shadowShift={data.shadowShift}
                                shadowRotate={data.shadowRotate}
                                noBlend={data.noBlend}
                                imgClass={data.imgClass}
                                carScale={data.carScale}
                                noShadow={data.noShadow}
                            />
                        </div>
                    </Reveal>

                    {/* the tabs: each one shows its content in the panel below */}
                    <div role="tablist" className={`mt-8 grid gap-3 md:mt-10 ${tabs.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
                        {tabs.map((t, i) => {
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
export default function MitsubishiModel() {
    const { model } = useParams()
    const data = details[model]

    if (!data) {
        return (
            <main className="bg-[#fcfcfc] py-32 text-center">
                <h1 className="text-3xl font-normal text-[#222]">Model not found</h1>
                <div className="mx-auto mt-4 h-1 w-16 rounded bg-lag-red" />
                <Link to="/brands/mitsubishi" className="mt-8 inline-block text-lag-red hover:underline">
                    Back to Vehicle Models
                </Link>
            </main>
        )
    }

    return <ModelPage key={model} data={data} />
}