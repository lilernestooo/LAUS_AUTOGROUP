import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { fetchPosts } from '../api/newsApi'
import { PAGES, BRANDS } from '../data/searchIndex'
import { isBrandActive } from '../config/brands'

/* latest news posts, loaded once and reused for a minute */
let cache = { at: 0, data: [] }
function usePosts(enabled) {
  const [posts, setPosts] = useState(cache.data)
  useEffect(() => {
    if (!enabled || Date.now() - cache.at < 60000) return
    fetchPosts({ page: 1, limit: 50 })
      .then((r) => {
        cache = { at: Date.now(), data: r.data }
        setPosts(r.data)
      })
      .catch(() => {})
  }, [enabled])
  return posts
}

const norm = (s) => (s || '').toLowerCase()
const plain = (s) => (s || '').replace(/<[^>]*>/g, '')
// every typed word must appear somewhere in the item
const hit = (words, ...fields) => words.every((w) => fields.some((f) => norm(f).includes(w)))

export default function SearchBox({ dark = false, autoFocus = false, onDone }) {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const posts = usePosts(q.trim().length > 0)

  const groups = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean)
    if (!words.length) return []
    const to = (n) => (n.post_name ? `/${n.post_name}` : `/news?post=${n.post_id}`)
    return [
      { title: 'Pages', items: PAGES.filter((p) => hit(words, p.label, p.keys)).slice(0, 4) },
      { title: 'Brands', items: BRANDS.filter((b) => (!b.brand || isBrandActive(b.brand)) && hit(words, b.label, b.keys)).slice(0, 6) },
      {
        title: 'News',
        items: posts
          .filter((n) => isBrandActive(n.post_category) && hit(words, n.post_title, n.post_category, plain(n.post_excerpt)))
          .slice(0, 6)
          .map((n) => ({ label: n.post_title, sub: n.post_category, to: to(n) })),
      },
    ].filter((g) => g.items.length)
  }, [q, posts])

  const flat = groups.flatMap((g) => g.items)

  useEffect(() => setActive(0), [q])

  const go = (item) => {
    if (!item) return
    if (item.external) window.open(item.to, '_blank', 'noopener,noreferrer')
    else navigate(item.to)
    setQ('')
    onDone?.()
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((i) => Math.min(i + 1, flat.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); go(flat[active]) }
  }

  const box = dark ? 'bg-lag-darker text-neutral-200' : 'bg-white text-[#333]'
  let n = -1

  return (
    <div>
      <div className="relative">
        <input
          type="text"
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Enter your search"
          aria-label="Search"
          className="w-full bg-white p-3 pr-10 text-sm text-black outline-none focus:ring-2 focus:ring-lag-red"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xl leading-none text-neutral-400 hover:text-lag-red"
          >
            ×
          </button>
        )}
      </div>

      {q.trim() && (
        <div className={`mt-2 max-h-72 overflow-y-auto ${box}`} role="listbox">
          {flat.length === 0 && <p className="p-4 text-sm opacity-70">No results for “{q.trim()}”.</p>}
          {groups.map((g) => (
            <div key={g.title}>
              <p className="border-b border-white/10 bg-black/10 px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] uppercase opacity-70">
                {g.title}
              </p>
              {g.items.map((item) => {
                n += 1
                const i = n
                return (
                  <button
                    key={`${g.title}-${item.to}-${item.label}`}
                    type="button"
                    role="option"
                    aria-selected={i === active}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => go(item)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors ${i === active ? 'bg-lag-red text-white' : ''}`}
                  >
                    <span className="line-clamp-1">{item.label}</span>
                    {item.sub && <span className="shrink-0 text-[11px] uppercase opacity-70">{item.sub}</span>}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* pop-up used by the navbar search icon */
export function SearchModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return createPortal(
    <div
      className="fixed inset-0 z-[300] flex items-start justify-center bg-black/70 p-4 pt-24 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-label="Search" className="w-full max-w-xl animate-slide-in bg-[#23252e] p-5 shadow-2xl">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg text-white">Search</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/10 text-2xl leading-none text-white transition hover:rotate-90 hover:bg-lag-red"
          >
            ×
          </button>
        </div>
        <SearchBox dark autoFocus onDone={onClose} />
      </div>
    </div>,
    document.body
  )
}