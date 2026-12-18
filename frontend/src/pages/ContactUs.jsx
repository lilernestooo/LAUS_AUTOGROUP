import { useSearchParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { isBrandActive } from '../config/brands'

const BASE = 'https://crm.lausgroup.com.ph/ContactUsNew/'

// only letters, numbers, spaces and a few symbols are allowed in the address
const safe = (s, fallback) => (s || fallback).replace(/[^\w &.\-]/g, '').slice(0, 60) || fallback

export default function ContactUs({ code, label }) {
  const [params] = useSearchParams()
  // a switched-off brand (src/config/brands.js) falls back to the general form
  const off = !isBrandActive(label || params.get('name'))
  const brand = off ? 'allbrands' : safe(code || params.get('brand'), 'allbrands')
  const name = off ? 'Us' : safe(label || params.get('name'), 'Us')

  // brand=BMW:Contact Premier Cars BMW:lausautogroup.com (colons stay as they are, spaces become %20)
  const src = `${BASE}?brand=${encodeURIComponent(brand)}:Contact%20${encodeURIComponent(name)}:lausautogroup.com`

  return (
    <main className="overflow-x-clip">
      <section className="relative bg-[#fcfcfc] pb-16 md:pb-24">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto max-w-[1100px] px-0 sm:px-6">
          <Reveal direction="up">
            <div className="relative overflow-hidden bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.15)]">
              {/* key: the frame reloads when the brand changes */}
              <iframe
                key={src}
                src={src}
                title="LausAutoGroup contact form"
                loading="lazy"
                scrolling="no"
                className="block h-[2150px] w-full border-0 sm:h-[1750px] lg:h-[1480px]"
                allow="clipboard-write"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}