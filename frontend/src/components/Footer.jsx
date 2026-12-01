import { Link } from 'react-router-dom'

/* Same routes as the navbar. A link without "to" is a placeholder until its page exists. */
const dealers = [
  { label: 'BMW', to: '/brands/bmw' },
  { label: 'Carmix', to: '/brands/carmix' },
  { label: 'Changhe', to: '/brands/changhe' },
  { label: 'Chevrolet', to: '/brands/chevrolet' },
  { label: 'Chery', to: '/brands/chery' },
  { label: 'Ford', to: '/brands/ford' },
  { label: 'Foton', to: '/brands/foton' },
  { label: 'Fuso', to: '/brands/fuso' },
  { label: 'Geely', to: '/brands/geely' },
  { label: 'Haima', to: '/brands/haima' },
  { label: 'Hyundai Passenger Cars', to: '/brands/hyundai-passenger-cars' },
  { label: 'Hyundai Trucks and Buses', to: '/brands/hyundai-trucks-and-buses' },
  { label: 'Jeep', to: '/brands/jeep' },
  { label: 'Kia', to: '/brands/kia' },
  { label: 'Mazda', to: '/brands/mazda' },
  { label: 'MINI', to: '/brands/mini' },
  { label: 'Mitsubishi', to: '/brands/mitsubishi' },
  { label: 'Peugeot', to: '/brands/peugeot' },
  { label: 'Piaggio APE' }, // no page yet (also hidden in the navbar)
  { label: 'Suzuki', to: '/brands/suzuki' },
  { label: 'Volkswagen', to: '/brands/volkswagen' },
]

const linkClass =
  'block p-[11px] text-sm text-neutral-300 transition-all duration-200 hover:bg-lag-red hover:pl-5 hover:text-white'

export default function Footer() {
  return (
    <footer className="bg-lag-dark text-white">
      <div className="mx-auto grid w-[92%] max-w-[1180px] gap-6 py-10 md:grid-cols-2">
        <div>
          <h3 className="mb-4 text-xl">Search for:</h3>
          <input
            type="text"
            placeholder="Enter your search"
            className="w-full bg-white p-3 text-sm text-black outline-none"
          />
        </div>

        <div>
          <h3 className="mb-4 text-xl">Dealer Links</h3>
          <ul className="max-h-[210px] overflow-y-auto pr-1 [scrollbar-color:#ffffff_#23252e] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-white [&::-webkit-scrollbar-track]:bg-lag-darker">
            {dealers.map((d) => (
              <li key={d.label} className="mb-[5px] bg-lag-darker">
                {d.to ? (
                  <Link
                    to={d.to}
                    onClick={() => window.scrollTo({ top: 0 })}
                    className={linkClass}
                  >
                    {d.label}
                  </Link>
                ) : (
                  <a href="#" className={linkClass}>
                    {d.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-[#3a3d48] py-7 text-center text-sm">
        Copyright © 2026 LausAutoGroup All Rights Reserved.
      </div>
    </footer>
  )
}