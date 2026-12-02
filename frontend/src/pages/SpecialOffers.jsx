import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import useAutoRefresh from '../hooks/useAutoRefresh'
import { CATEGORIES, fetchPosts } from '../api/newsApi'
import { Lightbox, Shine } from './NewsPage'

// same title style as the other pages
const titleStyle = 'font-semibold tracking-tight text-[#111]'

const ALL = 'All Special Offers'

const formatDate = (s) =>
  s ? new Date(s.replace(' ', 'T')).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : ''

// every published post, 50 at a time (up to 500)
async function loadAll() {
  const all = []
  for (let page = 1; page <= 10; page++) {
    const r = await fetchPosts({ page, limit: 50 })
    all.push(...r.data)
    if (page >= r.total_pages) break
  }
  return all
}

/* ---------- loading placeholders ---------- */
function Skeleton() {
  const heights = ['h-40', 'h-56', 'h-48', 'h-64', 'h-44', 'h-52', 'h-40', 'h-60']
  return (
    <div className="columns-2 gap-3 lg:columns-3 xl:columns-4" aria-hidden>
      {heights.map((h, i) => (
        <div key={i} className={`mb-3 ${h} animate-pulse break-inside-avoid bg-neutral-200`} />
      ))}
    </div>
  )
}

/* ---------- one offer card ---------- */
function OfferCard({ post, onZoom }) {
  return (
    <div className="group relative overflow-hidden bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] hover:ring-[#c00]/40">
      <button
        type="button"
        onClick={onZoom}
        aria-label={`Zoom: ${post.post_title}`}
        className="block w-full cursor-zoom-in"
      >
        <img
          src={post.hero_image_link}
          alt={post.post_title}
          loading="lazy"
          className="block h-auto w-full transition duration-700 group-hover:scale-105"
        />
      </button>

      <Shine />

      {/* corner buttons: zoom + open the post */}
      <div className="absolute top-2 right-2 z-20 flex translate-y-1 gap-1.5 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
        <button
          type="button"
          onClick={onZoom}
          aria-label="Zoom image"
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:scale-110 hover:bg-[#c00]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" />
          </svg>
        </button>
        <Link
          to={`/news?post=${post.post_id}`}
          aria-label={`Open post: ${post.post_title}`}
          className="grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:scale-110 hover:bg-[#c00]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>

      {/* info that slides up from the bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 translate-y-full bg-gradient-to-t from-black/85 via-black/60 to-transparent px-3 pt-10 pb-3 text-white transition-transform duration-300 ease-out group-hover:translate-y-0 [@media(hover:none)]:translate-y-0">
        <span className="mb-1.5 inline-block bg-[#c00] px-2 py-0.5 text-[10px] font-bold tracking-[0.15em] uppercase">
          {post.post_category || 'Uncategorized'}
        </span>
        <h3 className="line-clamp-2 text-sm leading-snug font-semibold">{post.post_title}</h3>
        <p className="mt-1 text-xs text-white/70">{formatDate(post.post_date)}</p>
      </div>

      {/* red line that grows on hover */}
      <span className="absolute inset-x-0 bottom-0 z-30 h-1 origin-left scale-x-0 bg-[#c00] transition-transform duration-500 group-hover:scale-x-100" />
    </div>
  )
}

export default function SpecialOffers() {
  const [posts, setPosts] = useState([])
  const [state, setState] = useState('loading') // loading | ok | error
  const [category, setCategory] = useState(ALL)
  const [zoom, setZoom] = useState(null) // index in the shown list, null = viewer closed
  const gridRef = useRef(null)

  // choose a category, and if the page is scrolled down, bring the top of the offers back into view
  const pick = (name) => {
    setCategory(name)
    const el = gridRef.current
    if (el && el.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 112 })
    }
  }

  const load = useCallback(() => {
    loadAll()
      .then((list) => {
        setPosts(list.filter((p) => p.hero_image_link))
        setState('ok')
      })
      .catch(() => setState((s) => (s === 'ok' ? 'ok' : 'error'))) // keep the old wall if a refresh fails
  }, [])

  useEffect(() => { load() }, [load])
  useAutoRefresh(load)

  // only categories that have at least one post, in the same order as the admin list
  const categories = useMemo(() => {
    const count = {}
    posts.forEach((p) => {
      const c = p.post_category || 'Uncategorized'
      count[c] = (count[c] || 0) + 1
    })
    const known = CATEGORIES.filter((c) => count[c])
    const extra = Object.keys(count).filter((c) => !CATEGORIES.includes(c))
    return [...known, ...extra].map((c) => ({ name: c, count: count[c] }))
  }, [posts])

  // if the chosen category has no posts anymore, go back to All
  useEffect(() => {
    if (category !== ALL && !categories.some((c) => c.name === category)) setCategory(ALL)
  }, [categories, category])

  const shown = category === ALL ? posts : posts.filter((p) => (p.post_category || 'Uncategorized') === category)
  const images = shown.map((p) => p.hero_image_link)
  const tabs = [{ name: ALL, count: posts.length }, ...categories]

  return (
    <main className="overflow-x-clip">
      <section className="relative bg-[#fcfcfc] pt-6 pb-20 md:pb-28">
        {/* soft decoration */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* ---------- compact header (same as the News page) ---------- */}
          <Reveal direction="down">
            <h1 className={`${titleStyle} text-[26px] md:text-[32px]`}>Special Offers</h1>
            <div className="mt-2 h-1 w-16 rounded bg-lag-red" />
            <p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#666]">
              New car deals and promos from our dealers. Choose a brand to see its latest offers.
            </p>
            <div className="mt-4 border-t border-[#111]" />
          </Reveal>

          <div ref={gridRef} className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-[250px_1fr] md:gap-8">
            {/* ---------- categories ---------- */}
            <Reveal direction="right" delay={100} className="min-w-0 md:sticky md:top-28 md:self-start">
              <div className="overflow-hidden bg-[#23252e] shadow-[0_6px_24px_-10px_rgba(0,0,0,0.25)] ring-1 ring-black/5">
                <div className="hidden items-center gap-2 bg-[#23252e] px-5 py-4 text-xs font-bold tracking-[0.2em] text-white uppercase md:flex">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M4 6h16M4 12h16M4 18h10" />
                  </svg>
                  Filter by brand
                </div>

                <ul className="flex overflow-x-auto md:block md:max-h-[calc(100vh-14rem)] md:overflow-y-auto [scrollbar-color:#fff_#171717] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white [&::-webkit-scrollbar-track]:bg-neutral-900">
                  {tabs.map((c) => {
                    const active = category === c.name
                    return (
                      <li key={c.name} className="shrink-0 md:shrink">
                        <button
                          type="button"
                          onClick={() => pick(c.name)}
                          aria-pressed={active}
                          className={`group/tab flex w-full cursor-pointer items-center justify-between gap-3 border-b border-l-4 border-b-white/10 px-5 py-3.5 text-left text-sm whitespace-nowrap transition-all duration-300 md:whitespace-normal ${active
                            ? 'border-l-[#c00] bg-[#c00] font-semibold text-white'
                            : 'border-l-transparent bg-[#23252e] text-white hover:border-l-[#c00] hover:bg-neutral-700 hover:pl-7'
                            }`}
                        >
                          <span>{c.name}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs transition-colors ${active ? 'bg-white/25 text-white' : 'bg-white/15 text-white group-hover/tab:bg-white/25'}`}
                          >
                            {c.count}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>

            {/* ---------- image wall ---------- */}
            <div className="min-w-0 md:min-h-[calc(100vh-8rem)]">
              {state === 'ok' && shown.length > 0 && (
                <Reveal direction="up">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3 text-sm text-[#777]">
                    <span>
                      Showing <b className="text-[#111]">{shown.length}</b> {shown.length === 1 ? 'offer' : 'offers'}
                      {category !== ALL && (
                        <>
                          {' '}in <b className="text-[#c00]">{category}</b>
                        </>
                      )}
                    </span>
                    {category !== ALL && (
                      <button
                        type="button"
                        onClick={() => pick(ALL)}
                        className="cursor-pointer text-[#c00] underline-offset-4 hover:underline"
                      >
                        Clear filter
                      </button>
                    )}
                  </div>
                </Reveal>
              )}

              {state === 'loading' && <Skeleton />}
              {state === 'error' && (
                <p className="py-16 text-center text-red-700">Special offers are unavailable right now.</p>
              )}
              {state === 'ok' && shown.length === 0 && (
                <div className="py-20 text-center">
                  <p className="text-lg font-semibold text-[#111]">No special offers yet</p>
                  <p className="mt-1 text-sm text-[#888]">Please check back soon.</p>
                </div>
              )}

              {/* key: the reveals replay when the category changes */}
              <div key={category} className="columns-2 gap-3 lg:columns-3 xl:columns-4">
                {shown.map((p, i) => (
                  <Reveal key={p.post_id} direction="zoom" delay={(i % 4) * 80} className="mb-3 break-inside-avoid">
                    <OfferCard post={p} onZoom={() => setZoom(i)} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* black line at the end of the page, same as the News page */}
          <Reveal direction="up">
            <div className="mt-16 border-t border-[#111]" />
            <p className="mt-5 text-sm leading-7 text-[#666]">
              <b className="text-[#111]">Disclaimer:</b>
              <br />
              LausAutoGroup reserves the right to remove, add or change items on this promotion without prior notice.
              Other restrictions may apply.
            </p>
          </Reveal>
        </div>
      </section>

      {zoom !== null && <Lightbox images={images} start={zoom} onClose={() => setZoom(null)} />}
    </main>
  )
}