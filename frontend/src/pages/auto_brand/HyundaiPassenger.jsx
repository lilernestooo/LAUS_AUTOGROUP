import { Link } from 'react-router-dom'
import Reveal from '../../components/Reveal'
import FacebookPage from '../../components/FacebookPage'

/* Hyundai photos AND the logo: put them in src/assets/hyundai/ (found by file name only, capital letters don't matter) */
const hyundaiImages = import.meta.glob('../../assets/hyundai/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default',
})
const hyundaiByFile = Object.fromEntries(
    Object.entries(hyundaiImages).map(([path, url]) => [path.split('/').pop().toLowerCase(), url])
)
const getHyundaiImg = (name) => (name ? hyundaiByFile[name.toLowerCase()] : undefined)

/* ---------- DATA ---------- */
const brand = {
    name: 'Hyundai',
    logo: 'Hyundai-Logo.png',
    website: { label: 'www.hyundai.ph', href: 'https://www.hyundai.ph' },
    //inquireHref: '/contact-us?brand=HYN&name=Hyundai%20Cars',
    inquireHref: '/hyundai-contact-us',
    privacyHref: '/hyundai-baliwag-data-privacy-notice', 
    // add slug: 'h100' to a model once its detail page and data file exist
    models: [
        { name: 'H100', slug: 'h100', image: 'Hyundai_H100_Thumbnail.jpg' },
        { name: 'Accent', slug: 'accent', image: 'Hyundai_Accent_Thumbnail-244x146.jpg' },
        { name: 'iOniq', slug: 'ioniq', image: 'Hyundai_iOniq_Thumbnail-244x146.jpg' },
        { name: 'Creta', slug: 'creta', image: 'Hyundai_Creta_Thumbnail.jpg' },
        { name: 'Santa Fe', slug: 'santa-fe', image: 'Hyundai_Santafe_Thumbnail-244x146.jpg' },
        { name: 'Staria', slug: 'staria', image: 'Hyundai_Staria_Thumbnail-244x146.jpg' },
        { name: 'Tucson', slug: 'tucson', image: 'Hyundai_Tucson_Thumbnail-244x146.jpg' },
        { name: 'Venue', slug: 'venue', image: 'Hyundai_Venue_Thumbnail-244x146.jpg' },
        { name: 'Stargazer', slug: 'stargazer', image: 'Stargazer-Thumbnail-244x146.jpg' },
    ],
    /* facebook: live Facebook page URL
       fbHeight: rendered height (360 = full card with a two-line name, 340 = full card,
       150 = compact card with the small Follow Page button) */
    dealers: [
        {
            name: 'Hyundai Baliwag',
            address: ['DRT. Highway, Baliwag, 3006 Bulacan,', 'Philippines'],
            phones: [
                { label: 'Sales:', numbers: ['0919 065 6402'] },
                { label: 'Service:', numbers: ['0918 854 2650', '0998 584 7987'] },
                { label: 'Customer Relation:', numbers: ['0918 854 2996'] },
                { label: 'Business Manager:', numbers: ['0918 854 2376'] },
            ],
            //email:'ktdelossantos@lausgroup.com.ph',
            facebook: 'https://www.facebook.com/HyundaiBaliwagOfficiaI/',
            fbHeight: 360,
        },
        {
            name: 'Hyundai Bataan',
            address: ['Roman Highway, Culis, Hermosa, Bataan', '(19.60 mi) Hermosa, Bataan'],
            phones: [{ label: 'Sales:', numbers: ['(045) 981 4411', '0918 854 2256'] }],
            //email:'csjusto@lausgroup.com.ph',
            facebook: 'https://www.facebook.com/HyundaiBataanOfficial/',
            fbHeight: 340,
        },
        {
            name: 'Hyundai Dagupan',
            address: ['Lucao District, Dagupan City, 2400,', 'Philippines'],
            phones: [
                { label: 'Mobile Number:', numbers: ['0918 854 2435'] },
                { label: 'Sales:', numbers: ['+63 918 854 2714'] },
                { label: 'Trunk Line:', numbers: ['+63 75 522 8888'] },
                { label: 'Service:', numbers: ['+63 918 854 2432'] },
            ],
            //email:'jmdeguzman.lgc@lausgroup.com.ph',
            facebook: 'https://www.facebook.com/Hyundai.Dagupan/',
            fbHeight: 360,
        },
        {
            name: 'Hyundai iSpace Malolos',
            address: ['Capitol Building 2 McArthur Highway,', 'Guinhawa, 3000 Malolos, Bulacan'],
            phones: [
                //{ label: 'Mobile Number:', numbers: ['0918 854 2376'] },
                { label: 'Sales:', numbers: ['0919 065 0018'] },
            ],
            //email: 'ktdelossantos@lausgroup.com.ph',
            facebook: 'https://www.facebook.com/Hyundai.iSpaceMalolos/',
            fbHeight: 360,
        },
        {
            name: 'Hyundai Ilocos Norte',
            address: ['National Highway, San Nicolas, Ilocos', 'Norte, Philippines'],
            phones: [
                { label: 'Sales:', numbers: ['+63 918 854 2473', '+63 998 587 8285'] },
                { label: 'Trunk Line:', numbers: ['(077) 670-3360'] },
                { label: 'Service:', numbers: ['(077) 670-1839', '+63 918 854 2707', '+63 917 329 2217'] },
            ],
            facebook: 'https://www.facebook.com/hyundai.ilocos/',
            fbHeight: 360,
        },
        {
            name: 'Hyundai La Union',
            address: ['National Highway, Madayegdeg, San', 'Fernando City, La Union, Philippines'],
            phones: [
                { label: 'Sales:', numbers: ['+63 918 854 2939'] },
                 { label: 'Trunk Line:', numbers: ['+63 72 700 8888'] },
                { label: 'Service:', numbers: ['+63 918 854 2969'] },
            ],
            facebook: 'https://www.facebook.com/hyundai.launionofficial/',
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
    const src = getHyundaiImg(model.image)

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

            {/* real live facebook page embed (only when the dealer has a link) */}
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

/* ---------- THE PAGE ---------- */
export default function HyundaiPassenger() {
    const logo = getHyundaiImg(brand.logo)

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
                                        className="w-44 max-w-full object-contain md:w-[280px]"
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
                                                    to={m.slug ? `/brands/hyundai-passenger-cars/${m.slug}` : null}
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

                    {/* ================= SIDEBAR: 6 DEALERS (scrolls inside itself) ================= */}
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