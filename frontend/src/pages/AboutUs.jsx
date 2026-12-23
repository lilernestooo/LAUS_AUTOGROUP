import Reveal from '../components/Reveal'
import { isBrandActive } from '../config/brands'
//import dealerMap from'../assets/about/Dealership-Map-5-19-2026.jpg'
import dealerMap from '../assets/dealership/LAG_DealershipMap_December.jpg'

import mitsubishi from '../assets/brand/mitsubishi.png'
import suzuki from '../assets/brand/suzuki.png'
import chevrolet from '../assets/brand/chevrolet.png'
import ford from '../assets/brand/ford.png'
import foton from '../assets/brand/foton.png'
import chery from '../assets/brand/Chery-260x139.png'
import hyundai from '../assets/brand/hyundai.png'
import kia from '../assets/brand/kia.png'
import mazda from '../assets/brand/mazda.png'
import bmw from '../assets/brand/bmw.png'
import changhe from '../assets/brand/changhe.png'
import jetour from '../assets/brand/jetour-home.png'
import fuso from '../assets/brand/fuso.png'
import haima from '../assets/brand/haima.png'
import mini from '../assets/brand/mini.png'
import Lynk from '../assets/brand/Lynk.png'
import geely from '../assets/brand/Geely.png'
import omoda from '../assets/omoda/omoda.png'
import icaur from '../assets/icaur/icaur.png'
import baic from '../assets/baic/Baic.png'

import harley from '../assets/brand/HarleyDavidson.png'
import bmw_motorrad from '../assets/brand/BMW_Motorrad.png'
import vespa from '../assets/brand/Vespa.png'
import triumph from '../assets/brand/triumph.png'
import aprilia from '../assets/brand/a-m.png'
import peugeot_motor from '../assets/brand/peugeot-motor.png'
import cf_moto from '../assets/brand/cf-moto.png'
import ape from '../assets/brand/piaggio.png'

const titleStyle = 'font-semibold tracking-tight text-[#111]'

/* ---------- BRANDS: add or remove a line to change what is shown ---------- */
const cars = [
  { name: 'Mitsubishi Motors', src: mitsubishi },
  { name: 'Suzuki', src: suzuki },
  { name: 'Chevrolet', src: chevrolet },
  { name: 'Ford', src: ford },
  { name: 'Foton', src: foton },
  { name: 'Chery', src: chery },
  { name: 'Hyundai', src: hyundai },
  { name: 'Kia', src: kia },
  { name: 'Mazda', src: mazda },
  { name: 'BMW', src: bmw, badge: true },
  { name: 'Changhe', src: changhe, brand: 'changhe' },
  { name: 'Jetour', src: jetour },
  { name: 'Fuso', src: fuso },
  { name: 'Haima', src: haima, brand: 'haima' },
  { name: 'MINI', src: mini },
  { name: 'Lynk & Co', src: Lynk },
  { name: 'Geely', src: geely, brand: 'geely' },
  { name: 'Omoda and Jaecoo', src: omoda, invert: true },
  { name: 'icaur', src: icaur },
  { name: 'BAIC', src: baic, invert: true },
]

const bikes = [
  { name: 'Harley-Davidson', src: harley },
  { name: 'BMW Motorrad', src: bmw_motorrad },
  { name: 'Vespa', src: vespa },
  { name: 'Triumph', src: triumph },
  { name: 'Aprilia / Moto Guzzi', src: aprilia },
  { name: 'Peugeot Motocycles', src: peugeot_motor },
  { name: 'CFMOTO', src: cf_moto },
  { name: 'Piaggio Ape', src: ape },
]

const sortByName = (list) =>
  [...list].sort((a, b) => a.name.trim().localeCompare(b.name.trim(), 'en', { sensitivity: 'base' }))

// checked at render time (see src/config/brands.js)
const visibleCars = () => cars.filter((c) => !c.brand || isBrandActive(c.brand))

function BrandGroup
({ title, items }) {
  return (
    <div className="mb-10 last:mb-0">
      {/* group heading with a red dot and a line */}
      <div className="mb-5 flex items-center gap-3">
        <span className="h-2 w-2 rounded-full bg-lag-red" />
        <h3 className="text-sm font-bold tracking-[0.2em] text-[#111] uppercase">{title}</h3>
        <span className="h-px flex-1 bg-neutral-200" />
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {items.map((b) => (
          <div
            key={b.name}
            className="flex w-[calc((100%-0.75rem)/2)] flex-col overflow-hidden border border-neutral-200 bg-neutral-100 sm:w-[calc((100%-1.5rem)/3)] md:w-[calc((100%-3rem)/5)]"
          >
            {/* logo area: same size for every brand */}
            <div className={`flex h-28 items-center justify-center overflow-hidden p-2 ${b.tile || ''}`}>
              <img
                src={b.src}
                alt={b.name}
                loading="lazy"
                style={b.scale ? { transform: `scale(${b.scale})` } : undefined}
                className={
                  b.badge
                    ? 'aspect-square h-full w-auto rounded-full bg-black object-contain p-1'
                    : `h-full w-full object-contain ${b.invert ? 'brightness-0' : ''}`
                }
              />
            </div>
            {/* name strip */}
            <p className="border-t border-neutral-200 bg-white px-2 py-1.5 text-center text-[11px] font-semibold tracking-wide text-[#666] uppercase">
              {b.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="mb-10 text-center">
      <Reveal direction="up">
        <span className="text-xs font-bold uppercase tracking-[0.3em] text-lag-red">{eyebrow}</span>
        <h2 className={`${titleStyle} mt-2 text-3xl md:text-4xl`}>{title}</h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded bg-lag-red" />
      </Reveal>
    </div>
  )
}

/* glare that sweeps across an image on hover (the parent needs "group relative overflow-hidden") */
function Shine() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 z-[5] w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-none group-hover:translate-x-[400%] group-hover:transition-transform group-hover:duration-1000 group-hover:ease-out motion-reduce:hidden"
    />
  )
}

export default function AboutUs() {
  return (
    <main className="overflow-x-clip">
      {/* ---------- Intro ---------- */}
      <section className="relative bg-[#fcfcfc] py-12 md:py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal direction="down">
            <span className="text-xs font-bold tracking-[0.3em] text-lag-red uppercase">About us</span>
            <h1 className={`${titleStyle} mt-2 text-3xl md:text-5xl`}>LausAutoGroup</h1>
            <div className="mt-4 flex items-center gap-2 text-sm text-[#777]">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              August 2022
            </div>
            <div className="mt-5 mb-10 h-1 w-16 rounded bg-lag-red" />
          </Reveal>

          {/* items-start: columns no longer stretch to equal height */}
          <div className="grid items-start gap-8 lg:grid-cols-5 lg:gap-12">
            {/* main text: both paragraphs together in one column */}
            <Reveal direction="right" delay={100} className="lg:col-span-3">
              <div className="space-y-6 border-l-4 border-lag-red pl-6 text-[15px] leading-8 text-[#666] md:text-base">
                <p>
                  <strong className="text-lag-dark">The LausAutoGroup</strong> is the largest and fastest growing
                  multi-brand automotive network in the country today. We are a highly respected name in providing
                  customer care and satisfaction. We have established this strong reputation in the last 45 years by
                  doing business that gives first-class sales and after-sales service to customers. Our dealerships
                  offer the widest selection of vehicles that suit your needs; be it for personal, family or business
                  use. Choose what suits you, because at LausAutoGroup,
                </p>
                <p>
                  Over nearly four decades, the LausAutoGroup has steadily grown into more than 60 branches spanning
                  three regions — Metro Manila, Central and Northern Luzon — making it the nation’s leading automotive
                  powerhouse thus far. The LausAutoGroup currently has {visibleCars().length} of the world’s best automobile brands, and
                  it also caters to motorcycle enthusiasts with the best motorbike brands in the world.
                </p>
              </div>
            </Reveal>

            {/* slogan (h-full removed so the card keeps its natural height) */}
            <Reveal direction="left" delay={200} className="lg:col-span-2">
              <div className="group relative flex flex-col justify-between overflow-hidden border-t-4 border-lag-red bg-white p-7 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.3)] ring-1 ring-black/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-18px_rgba(0,0,0,0.35)] md:p-8">
                {/* soft red glow in the corner */}
                <span aria-hidden className="pointer-events-none absolute -right-14 -bottom-14 h-44 w-44 rounded-full bg-lag-red/10 blur-3xl" />

                <div className="relative">
                  <span className="text-[11px] font-bold tracking-[0.3em] text-[#888] uppercase">
                    Choose what suits you
                  </span>
                  <p className="mt-3 text-3xl leading-tight font-bold text-[#111] md:text-4xl">
                    We have the <span className="text-lag-red">right car</span> for you!
                  </p>
                  <span className="mt-5 block h-1 w-16 rounded bg-lag-red" />
                </div>

                {/* quick facts, taken from the text of this page */}
                <div className="relative mt-8 grid grid-cols-3 divide-x divide-neutral-200 border-t border-neutral-200 pt-5 text-center">
                  {[
                    ['60+', 'Branches'],
                    [String(visibleCars().length), 'Car brands'],
                    ['3', 'Regions'],
                  ].map(([n, label]) => (
                    <div key={label} className="px-2">
                      <div className="text-2xl font-bold text-lag-red md:text-3xl">{n}</div>
                      <div className="mt-1 text-[11px] font-semibold tracking-[0.15em] text-[#777] uppercase">{label}</div>
                    </div>
                  ))}
                </div>

                {/* red line that grows on hover */}
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lag-red transition-transform duration-500 group-hover:scale-x-100" />

                <Shine />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- Brands ---------- */}
      <section className="relative bg-white py-12 md:py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lag-gray to-transparent" />
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle eyebrow="What we offer" title="Our Brands" />

          <Reveal direction="up" delay={100}>
            <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-black/10 md:p-8">
              <BrandGroup title="Automobiles" items={sortByName(visibleCars())} />
              <BrandGroup title="Motorcycles" items={sortByName(bikes)} />
            </div>
          </Reveal>

          {/* Carmix */}
          <Reveal direction="up">
            <div className="group relative mt-12 overflow-hidden bg-neutral-50 p-6 shadow-sm ring-1 ring-black/5 transition duration-300 hover:shadow-lg md:p-8">
              <span className="absolute inset-y-0 left-0 w-1.5 bg-lag-red" />
              <p className="pl-3 text-[15px] leading-8 text-[#666] md:text-base">
                The LausAutoGroup is also a highly respected name in the local market for quality second hand cars, a
                reputation developed for 38 years now through{' '}
                <strong className="text-lag-dark">Carmix</strong> — featuring all car brands with affordable prices
                including trade in options.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Dealer network ---------- */}
      <section className="relative bg-[#fcfcfc] pt-16 pb-24 md:pt-24 md:pb-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lag-gray to-transparent" />
        <div className="mx-auto max-w-5xl px-6">
          <SectionTitle eyebrow="Where to find us" title="Dealer Network" />

          <Reveal direction="up" delay={100}>
            <div className="group relative overflow-hidden rounded-2xl bg-white p-3 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.25)] ring-1 ring-black/5 transition duration-500 hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)] md:p-5">
              <img
                src={dealerMap}
                alt="LausGroup Dealer Network map"
                className="h-auto w-full rounded-lg"
                loading="lazy"
              />
              <Shine />
            </div>
            <div className="mt-5 flex justify-center">
              <a
                href={dealerMap}
                target="_blank"
                rel="noreferrer"
                className="group/btn relative inline-flex items-center gap-2 overflow-hidden border border-lag-red bg-white px-6 py-2.5 text-sm font-semibold tracking-wide text-lag-red uppercase transition-colors duration-500 hover:text-white"
              >
                <span className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover/btn:translate-x-0" />
                <span className="relative">Open full size</span>
                <svg className="relative transition-transform duration-300 group-hover/btn:translate-x-1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  )
}