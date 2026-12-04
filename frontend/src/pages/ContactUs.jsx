import { useSearchParams } from 'react-router-dom'
import Reveal from '../components/Reveal'
import logo from '../assets/logo/LAG_Black_Logo.png'

const BASE = 'https://crm.lausgroup.com.ph/ContactUs/contactForm_LAG.php'

// only letters, numbers, spaces and a few symbols are allowed in the address
const safe = (s, fallback) => (s || fallback).replace(/[^\w &.\-]/g, '').slice(0, 60) || fallback

export default function ContactUs({ code, label }) {
  const [params] = useSearchParams()
  const brand = safe(code || params.get('brand'), 'allbrands')
  const name = safe(label || params.get('name'), 'Us')

  // brand=BMW:Contact Premier Cars BMW:lausautogroup.com (colons stay as they are, spaces become %20)
  const src = `${BASE}?brand=${encodeURIComponent(brand)}:Contact%20${encodeURIComponent(name)}:lausautogroup.com`

  return (
    <main className="overflow-x-clip">
      <section className="relative bg-[#fcfcfc] pb-16 md:pb-24">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto max-w-[1100px] px-0 sm:px-6">
          <Reveal direction="up">
            <div className="relative overflow-hidden border-x border-neutral-200 bg-white shadow-[0_10px_40px_-15px_rgba(0,0,0,0.15)]">
              {/* phones: logo in its own row, right end */}
              <div className="flex justify-end px-5 pt-4 lg:hidden">
                <img src={logo} alt="LausAutoGroup" className="h-12 w-auto" />
              </div>

              {/* desktop: logo in the empty top-right corner of the form, next to the CONTACT US heading */}
              <img
                src={logo}
                alt="LausAutoGroup"
                className="pointer-events-none absolute top-9 right-10 z-10 hidden h-11 w-auto bg-white lg:block"
              />

              {/* key: the frame reloads when the brand changes */}
              <iframe
                key={src}
                src={src}
                title="LausAutoGroup contact form"
                loading="lazy"
                scrolling="no"
                className="block h-[1500px] w-full border-0 lg:h-[880px]"
                allow="clipboard-write"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}