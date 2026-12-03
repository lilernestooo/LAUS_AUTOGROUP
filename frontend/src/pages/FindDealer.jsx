import { useMemo, useState } from 'react'
import Reveal from '../components/Reveal'

/* ---------- DATA ----------
   D(brand, name, address, [[label, 'line | line'], ...], email)
   Lines with a real phone number become tap-to-call links; the rest ("Local Nos: 112", "to 42") stay plain text. */
const D = (brand, name, address, phones, email) => ({
  brand,
  name,
  address,
  email,
  phones: phones.map(([label, nums]) => ({ label, lines: nums.split(' | ') })),
})

const REGIONS = [
  {
    id: 'Baguio',
    dealers: [
      D('Ford', 'Ford Metro Baguio', 'Marcos Highway, Tuba, Benguet, Philippines 2603', [
        ['Trunk Line:', '+63 74 423 1641 to 42'],
        ['Mobile No:', '+63 918 854 2453'],
        ['Service / Parts & Accessories:', '+63 918 854 2213'],
      ]),
      D('Nissan', 'Nissan Baguio', 'Marcos Highway, Tuba, Benguet, Philippines 2603', [
        ['Mobile No:', '+63 918 854 2370 | +63 917 805 1525'],
      ]),
      D('Chevrolet', 'Chevrolet Baguio', '125 Marcos Highway, Brgy. Poblacion, Tuba, Benguet, Philippines 2603', [
        ['Mobile No:', '+63 918 854 2708'],
      ]),
    ],
  },
  {
    id: 'Bataan',
    dealers: [
      D('Nissan', 'Nissan Bataan', 'Mc Arthur Highway, Culis, Hermosa, Bataan, Philippines 2111', [
        ['Sales:', '+63 918 854 2762'],
        ['After Sales:', '+63 918 854 2749'],
        ['Parts:', '+63 908 814 8024'],
        ['Customer Service:', '+63 918 854 2751'],
      ]),
      D('Haima', 'Haima Bataan', 'Roman Highway, Palihan, Hermosa, Bataan, Philippines 2111', [
        ['Trunk Line:', '+63 47 491 4501'],
        ['Mobile No:', '+63 918 854 2943'],
        ['Service & Parts:', '+63 47 491 4501'],
      ]),
      D('Hyundai', 'Hyundai Bataan', 'Roman Highway, Culis, Hermosa, Bataan, Philippines', [
        ['Sales:', '+63 919 065 6405'],
      ]),
    ],
  },
  {
    id: 'Bulacan',
    dealers: [
      D('Mitsubishi', 'Mitsubishi Carworld Malolos', 'Carworld Bldg., McArthur Highway, Sumapang Matanda, City of Malolos, Bulacan, Philippines', [
        ['Sales:', '+63 918 854 2610 | +63 998 587 8452 | +63 918 854 2614'],
        ['After Sales:', '+63 918 854 2736'],
        ['Parts:', '+63 918 854 2616'],
        ['Customer Service:', '+63 998 587 8271 | +63 918 854 2611 | +63 918 854 2610'],
      ]),
      D('Mitsubishi', 'Mitsubishi Carworld Marilao', 'McArthur Highway, Tabing-Ilog, Marilao, Bulacan, Philippines 3019', [
        ['Trunk Line:', '+63 44 711 2895 to 97'],
        ['Mobile No:', '+63 918 854 2792'],
        ['Service:', 'Local Nos: 112 | Local Nos: 109 & 112 | SMART: +63 999 343 6010 | GLOBE: +63 905 212 5680 | SUN: +63 923 747 9281'],
        ['Parts:', 'Local Nos: 115'],
      ]),
      D('Haima', 'Haima Baliwag', 'DRT Highway, Pagala, Baliwag, Bulacan, Philippines 3006 (in front of SM Baliwag)', [
        ['Sales:', '+63 918 854 2907'],
        ['After Sales:', '+63 998 587 8231'],
      ]),
      D('Haima', 'Haima Marilao', 'McArthur Highway, Tabing Ilog, Marilao, Bulacan, Philippines 3006', [
        ['Mobile No:', '+63 918 854 2386'],
      ]),
      D('Kia', 'Kia Baliwag', 'DRT Highway, Pagala, Baliuag, Bulacan, Philippines 3006', [
        ['Sales:', '+63 918 854 2412'],
        ['After Sales:', '+63 998 587 8231'],
        ['Landline Number:', '044 764 7337'],
      ]),
      D('Kia', 'Kia Malolos', 'Capitol Building 2, MacArthur Highway, Malolos, Bulacan, Philippines 3000', [
        ['Business Manager:', '+63 918 854 2412'],
      ]),
      D('Hyundai', 'Hyundai Baliwag', 'DRT Highway, Baliwag, Bulacan, Philippines 3006', [
        ['Sales:', '+63 918 854 2376'],
        ['After Sales:', '+63 918 854 2650 | +63 998 584 7987'],
        ['Parts:', '+63 918 854 2130'],
        ['Customer Service:', '+63 918 854 2996'],
      ]),
      D('Hyundai', 'Hyundai iSpace Malolos', 'Capitol Building 2, McArthur Highway, Guinhawa, Malolos, Bulacan, Philippines 3000', [
        ['Sales:', '+63 919 065 0018'],
      ]),
      D('Hyundai', 'Hyundai Marilao', 'MacArthur Highway, Tabing-Ilog, Marilao, Bulacan, Philippines', [
        ['Sales:', '+63 999 223 0304'],
      ]),
    ],
  },
  {
    id: 'Ilocos Norte',
    dealers: [
      D('Ford', 'Ford Ilocos Norte', 'San Marcos, San Nicolas, Ilocos Norte, Philippines 2901', [
        ['Business Manager:', '+63 918 854 2300'],
        ['Trunk Line:', '+63 77 617 1063'],
        ['Sales:', '+63 77 617 1063 | +63 917 571 5742'],
        ['Service / Parts & Accessories:', '+63 918 854 2275'],
      ]),
      D('Chevrolet', 'Chevrolet Ilocos Norte', 'San Marcos, San Nicolas, Ilocos Norte, Philippines 2901', [
        ['Trunk Line:', '+63 77 677 1951 | +63 77 677 1952'],
        ['Mobile No:', '+63 918 854 2991'],
        ['Service:', '+63 918 854 2125'],
      ]),
      D('Haima', 'Haima Ilocos Norte', 'National Highway, Brgy. 16, San Marcos, San Nicolas, Ilocos Norte, Philippines', [
        ['Sales:', '+63 918 854 2291'],
      ]),
      D('Hyundai', 'Hyundai Ilocos Norte', 'National Highway, San Nicolas, Ilocos Norte, Philippines', [
        ['Sales:', '+63 918 854 2473 | +63 919 065 0038'],
        ['After Sales:', '+63 918 854 2707 | +63 918 854 2327'],
        ['Parts:', '+63 999 223 0335'],
        ['Customer Service:', '+63 919 065 8864'],
      ]),
      D('Nissan', 'Nissan Ilocos Norte', 'National Highway, Brgy. 19, San Lorenzo, San Nicolas, Ilocos Norte, Philippines', [
        ['Sales:', '+63 999 229 7681 | 077 600 2921 | +63 998 587 8285 | 077 670 2921'],
      ]),
    ],
  },
  {
    id: 'Isabela',
    dealers: [
      D('Ford', 'Ford Isabela', 'City Road, Dubinan East, Santiago City, Isabela, Philippines 3311', [
        ['Sales:', '+63 928 550 0803'],
        ['Trunk Line:', '+63 78 305 0337'],
        ['Service:', '+63 918 854 2398 | +63 917 551 5853'],
      ]),
      D('Kia', 'Kia Isabela', 'City Road, Dubinan East, Santiago City, Isabela, Philippines 3311', [
        ['Sales:', '+63 919 065 8755'],
        ['After Sales:', '+63 919 065 8755 | +63 908 814 6640'],
        ['Customer Service:', '+63 919 065 8755'],
      ]),
    ],
  },
  {
    id: 'La Union',
    dealers: [
      D('Hyundai', 'Hyundai La Union', 'National Highway, Madayegdeg, San Fernando City, La Union, Philippines', [
        ['Sales:', '+63 918 854 2939 | +63 918 854 2393'],
        ['After Sales:', '+63 918 854 2969 | +63 999 226 4737'],
        ['Parts:', '+63 918 854 2969'],
        ['Customer Service:', '+63 999 226 4740'],
      ]),
      D('Haima', 'Haima La Union', 'National Highway, Tabtabungao, Rosario, La Union, Philippines', [
        ['Sales:', '+63 918 854 2640 | +63 919 065 4359 | +63 917 500 6461'],
      ]),
      D('Changhe', 'Changhe La Union', 'National Highway, Tabtabungao, Rosario, La Union, Philippines', [
        ['Sales:', '+63 918 854 2640 | (072) 619-4493'],
      ]),
    ],
  },
  {
    id: 'Metro Manila',
    dealers: [
      D('Ford', 'Ford Libis', '186 E. Rodriguez Jr. Ave., Bagumbayan, Quezon City, Philippines 1110', [
        ['Sales:', '+63 918 854 2741 | +63 918 854 2724'],
        ['Parts:', '+63 918 854 2740'],
        ['Customer Service:', '+63 918 854 2728 | +63 917 898 3673'],
      ]),
    ],
  },
  {
    id: 'Nueva Ecija',
    dealers: [
      D('Ford', 'Ford Cabanatuan', 'Maharlika Highway, Sumacab Este, Cabanatuan City, Philippines 3100', [
        ['Business Manager:', '+63 918 854 2222'],
        ['Trunk Line:', '+63 44 463 9660'],
        ['Service:', '+63 918 854 2986'],
      ]),
      D('Mazda', 'Mazda Cabanatuan', 'Maharlika Highway, Sumacab Este, Cabanatuan City, Nueva Ecija, Philippines 3100', [
        ['Sales:', '+63 919 078 8497 | +63 918 854 2533 | +63 918 854 2555 | +63 919 078 8496'],
        ['After Sales:', '+63 918 854 2356'],
        ['Customer Service:', '+63 918 854 2515'],
      ]),
    ],
  },
  {
    id: 'Pangasinan',
    dealers: [
      D('Chevrolet', 'Chevrolet Dagupan', 'Lucao District, Dagupan City, Philippines 2400', [
        ['Business Manager:', '+63 918 854 2423'],
        ['Trunk Line:', '+63 75 523 7777 | +63 75 515 5577'],
        ['Sales:', '+63 918 854 2424'],
        ['Service:', '+63 918 854 2309'],
      ]),
      D('Ford', 'Ford Dagupan', 'Lucao District, Dagupan City, Philippines 2400', [
        ['Business Manager:', '+63 918 854 2948'],
        ['Trunk Line:', '+63 75 522 2222'],
        ['Sales:', '+63 918 854 2948'],
        ['Service:', '+63 918 854 2145 | +63 918 854 2165'],
      ]),
      D('Haima', 'Haima Urdaneta', 'McArthur Highway, Urdaneta City, Pangasinan, Philippines 2428', [
        ['Sales:', '+63 918 854 2755 | +63 918 854 2942'],
      ]),
      D('Haima', 'Haima Calasiao', 'MacArthur Highway, Calasiao, Pangasinan, Philippines', [
        ['Sales:', '+63 918 854 2755 | +63 998 587 8663'],
        ['Customer Service:', '+63 998 587 8663'],
      ]),
      D('Kia', 'Kia Pangasinan', 'McArthur Highway, Barangay Ambonao, Calasiao, Pangasinan, Philippines 2418', [
        ['Sales:', '+63 918 854 2426 | +63 918 854 2346'],
        ['After Sales:', '+63 918 854 2378'],
        ['Parts:', '+63 925 881 9097'],
        ['Customer Service:', '+63 918 854 2410'],
      ]),
      D('Mazda', 'Mazda Dagupan', 'Lucao District, Dagupan City, Philippines 2400', [
        ['Sales:', '+63 918 854 2713'],
        ['Customer Service:', '+63 918 854 2380'],
      ]),
      D('Hyundai', 'Hyundai Dagupan', 'Lucao District, Dagupan City, Philippines 2400', [
        ['Sales:', '+63 918 854 2714'],
        ['After Sales:', '+63 918 854 2432'],
        ['Parts:', '+63 919 062 0749'],
        ['Customer Service:', '+63 918 854 2433'],
      ]),
    ],
  },
  {
    id: 'Pampanga',
    dealers: [
      D('Mitsubishi', 'Mitsubishi Carworld Pampanga', 'Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000', [
        ['Sales:', '+63 949 994 2737'],
        ['After Sales:', '+63 918 854 2176'],
        ['Parts:', '+63 918 854 2172 | +63 918 854 2189 | +63 918 854 2179'],
        ['Customer Service:', '+63 939 984 2153 | +63 919 008 9872 | +63 918 854 2916'],
      ]),
      D('FUSO', 'Carworld FUSO Pampanga', 'FUSO Carworld Pampanga Building, Jose Abad Santos Avenue, Macabacle, Bacolor, Pampanga, Philippines 2001', [
        ['Sales:', '+63 998 587 8280'],
        ['After Sales:', '+63 998 587 8277'],
        ['Parts:', '+63 918 854 2957'],
        ['Customer Service:', '+63 998 587 8278'],
      ]),
      D('Ford', 'Ford Pampanga', 'Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000', [
        ['Sales:', '+63 998 587 8331 | +63 918 854 2767'],
        ['Parts:', '+63 998 587 8235'],
        ['Customer Service:', '+63 917 569 9678 | +63 918 854 2947 | +63 918 854 2985'],
      ]),
      D('Chevrolet', 'Chevrolet Pampanga', 'Jose Abad Santos Avenue, San Fernando City, Pampanga, Philippines', [
        ['Sales:', '+63 918 854 2241 | +63 918 854 2221'],
        ['After Sales:', '+63 918 854 2487'],
        ['Parts:', '+63 918 854 2747'],
        ['Customer Service:', '+63 918 854 2747'],
      ]),
      D('Mazda', 'Mazda Pampanga', 'Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000', [
        ['Sales:', '+63 918 854 2209 | +63 919 065 0309 | +63 918 854 2237'],
        ['After Sales:', '+63 918 854 2186'],
        ['Parts:', '+63 918 854 2183'],
        ['Customer Service:', '+63 918 854 2392'],
      ]),
      D('Kia', 'Kia Pampanga', 'Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000', [
        ['Sales:', '+63 918 854 2310 | +63 918 854 2970 | +63 918 854 2756'],
        ['After Sales:', '+63 917 635 5291 | +63 918 854 2490'],
        ['Parts:', '+63 918 854 2490'],
        ['Customer Service:', '+63 918 854 2283'],
      ]),
      D('Ford', 'Ford Clark', 'LGC Automotive Services Bldg., M.A. Roxas Highway, Clark Freeport Zone, Pampanga, Philippines 2009', [
        ['Sales:', '+63 998 599 0588'],
        ['Parts:', '+63 998 967 0826'],
        ['Customer Service:', '+63 998 967 2757'],
      ]),
      D('Kia', 'Kia Clark', 'LGC Automotive Services Building, M.A. Roxas Avenue, Clark, Pampanga, Philippines', [
        ['Business Manager:', '+63 998 587 8258'],
      ]),
      D('Nissan', 'Nissan Clark', 'LGC Automotive Services Building, M.A. Roxas Highway, Clark Freeport Zone, Pampanga, Philippines', [
        ['Sales:', '0919 065 8130 | 0918 854 2997'],
        ['Parts:', '0998 539 7266'],
        ['Customer Service:', '0919 065 0013 | 0999 226 6049'],
      ]),
      D('Suzuki', 'Suzuki Auto Clark Satellite', 'LGC Automotive Services Bldg., M.A. Roxas Highway, Clark Freeport Zone 2009, Pampanga', [
        ['Sales:', '+63 918 854 2967 | +63 918 854 2978'],
        ['After Sales:', '+63 918 854 2252'],
        ['Parts:', '+63 918 854 2242'],
        ['Customer Service:', '+63 918 854 2119'],
      ]),
      D('Suzuki', 'Suzuki Auto San Fernando', 'Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000', [
        ['Sales:', '+63 918 854 2232 | +63 918 854 2431'],
        ['After Sales:', '+63 918 854 2252'],
        ['Parts:', '+63 918 854 2242'],
        ['Customer Service:', '+63 918 854 2119'],
      ]),
      D('BMW', 'Premier Cars BMW', 'Ground Floor, CGIC Bldg., Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000', [
        ['Sales:', '045 963 7777 | +63 918 854 2431'],
      ], 'customercare@premiercarsbmw.com.ph'),
      D('MINI', 'MINI Pampanga', 'Levy P. Laus Corporate Centre, Event Centre Boulevard, LausGroup Complex, Jose Abad Santos Avenue, San Fernando, Pampanga 2000', [
        ['Business Manager:', '+63 919 065 0041'],
        ['Sales:', '+63 919 065 0041 | +63 919 065 0027'],
        ['After Sales:', '+63 919 065 0029'],
        ['Parts:', '+63 908 889 4095'],
        ['Customer Service:', '+63 919 065 0028'],
      ]),
      D('Jeep', 'Jeep Pampanga', 'Levy P. Laus Corporate Center, Event Centre Blvd., LausGroup Complex, San Fernando, Pampanga 2000', [
        ['Mobile Number:', '+63 919 069 7716'],
      ]),
      D('Jeep', 'Jeep Clark', 'LGC Automotive Services Bldg., MA Roxas Highway, Clark Freeport Zone, Pampanga', [
        ['Sales:', '+63 998 590 2658 | +63 999 223 0297'],
        ['After Sales:', '045 499 5562'],
        ['Parts:', '+63 999 223 0296'],
        ['Customer Service:', '+63 999 223 0298'],
      ]),
      D('Volkswagen', 'Volkswagen Pampanga', 'McArthur Highway, Dolores, City of San Fernando, Pampanga', [
        ['Sales:', '+63 918 854 2163 | +63 918 854 2162'],
        ['After Sales:', '+63 918 854 2162 | +63 918 854 2976'],
        ['Parts:', '+63 918 854 2976'],
        ['Customer Service:', '+63 918 854 2134'],
      ]),
      D('Haima', 'Haima Pampanga', 'Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000', [
        ['Sales:', '+63 918 854 2215'],
        ['After Sales:', '+63 999 885 0919'],
        ['Parts:', '+63 998 591 5541'],
        ['Customer Service:', '+63 918 854 2975'],
      ]),
      D('Geely', 'Geely Pampanga', 'Jose Abad Santos Avenue, Macabacle, Bacolor, Pampanga', [
        ['Sales:', '0918 854 2766'],
      ]),
      D('Foton', 'Foton Bacolor', 'Jose Abad Santos Avenue, Bacolor, Pampanga', [
        ['Sales:', '+63 908 810 8573'],
        ['After Sales:', '+63 908 865 4402'],
        ['Parts:', '+63 908 810 8560'],
        ['Customer Service:', '+63 919 065 0307'],
      ]),
      D('Foton', 'Foton Metro Clark', 'McArthur Highway, Dau, Mabalacat City, Pampanga', [
        ['Sales:', '0998 587 8215'],
        ['After Sales:', '0918 854 2904'],
        ['Parts:', '0919 065 0054'],
        ['Customer Service:', '0919 065 0054 | 0918 854 2904'],
      ]),
      D('Peugeot', 'Peugeot Pampanga', 'Levy P. Laus Corporate Center, Event Centre Blvd., LausGroup Complex, Jose Abad Santos Ave., San Fernando, Pampanga 2000', [
        ['Sales:', '+63 999 223 0313'],
      ]),
      D('Changhe', 'Changhe Automobile Angeles', 'McArthur Highway, corner San Pablo St., Brgy. Claro M. Recto, Angeles City, Pampanga', [
        ['Telephone:', '(045) 409 0794'],
        ['Mobile:', '+63 918 854 2386'],
      ]),
      D('Changhe', 'Changhe Automobile Pampanga', 'Jose Abad Santos Ave., Macabacle, Bacolor, Pampanga', [
        ['Telephone:', '(045) 981 4411'],
        ['Mobile:', '+63 918 854 2256'],
      ]),
      D('Aprilia', 'Aprilia Pampanga', 'LausGroup Motorcycle Hub, Microtel Lane, Event Centre Boulevard, LausGroup Complex, San Fernando, Philippines', [
        ['Sales:', '+63 919 089 4515'],
      ]),
      D('Bikerbox', 'Bikerbox Pampanga', 'LausGroup Motorcycle Hub, Microtel Lane, Event Centre Boulevard, LausGroup Complex, San Fernando, Philippines', [
        ['Sales:', '+63 919 089 4515'],
      ]),
      D('Harley-Davidson', 'Harley-Davidson of Pampanga', 'LausGroup Motorcycle Hub, Microtel Lane, Event Centre Boulevard, LausGroup Complex, San Fernando, Philippines', [
        ['Sales:', '+63 999 223 0322'],
      ]),
      D('Moto Guzzi', 'Moto Guzzi Pampanga', 'LausGroup Motorcycle Hub, Microtel Lane, Event Centre Boulevard, LausGroup Complex, San Fernando, Philippines', [
        ['Sales:', '+63 919 089 4515'],
      ]),
      D('Vespa', 'Vespa Pampanga', 'LausGroup Motorcycle Hub, Microtel Lane, Event Centre Boulevard, LausGroup Complex, San Fernando, Philippines', [
        ['Sales:', '+63 919 089 4509'],
        ['After Sales:', '+63 919 089 4515'],
        ['Parts:', '+63 919 089 4572'],
      ]),
      D('BMW Motorrad', 'BMW Motorrad', 'Ground Floor, CGIC Bldg., Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000', [
        ['Sales:', '+63 918 854 2938'],
        ['After Sales & Parts:', '+63 918 963 7777'],
        ['Customer Service:', '+63 918 854 2124'],
      ]),
    ],
  },
  {
    id: 'Subic',
    dealers: [
      D('Mitsubishi', 'Mitsubishi Carworld Subic', 'Lot C-8 Subic Gateway Park, Phase I Commercial Area, Rizal Highway, Subic Freeport Zone, Philippines 2200', [
        ['Business Manager:', '+63 998 587 8211'],
        ['Trunk Line:', '+63 47 250 0808'],
        ['Service:', '+63 918 854 2812'],
      ]),
      D('Ford', 'Ford Subic', 'Lot C-2, Subic Bay Gateway Park, Phase 1, Commercial Area, Subic Bay Freeport Zone, Philippines 2209', [
        ['Business Manager:', '+63 918 854 2169'],
        ['Trunk Line:', '+63 47 250 3673'],
        ['Sales:', '+63 918 854 2421 | +63 918 854 2251 | +63 917 569 9876 | +63 917 552 7062'],
        ['Service:', '+63 918 854 2217'],
      ]),
    ],
  },
  {
    id: 'Tarlac',
    dealers: [
      D('Mitsubishi', 'Mitsubishi Carworld Tarlac', 'McArthur Highway, San Roque, Tarlac City, Tarlac, Philippines 2300 (beside SM Tarlac)', [
        ['Business Manager:', '+63 918 854 2215'],
        ['Trunk Line:', '+63 45 982 5551 to 52'],
        ['Service:', 'Local Nos: 108, 107 | +63 918 854 2245'],
      ]),
      D('Ford', 'Ford Tarlac', 'McArthur Highway, San Nicolas, Tarlac City, Tarlac, Philippines 2300', [
        ['Sales:', '+63 918 854 2322'],
        ['After Sales:', '+63 998 587 8247'],
        ['Parts:', '+63 908 814 6356'],
        ['Customer Service:', '+63 918 854 2934'],
      ]),
      D('Haima', 'Haima Tarlac', 'MacArthur Highway, Tarlac City, Tarlac, Philippines 2300', [
        ['Sales:', '+63 999 223 0315 | (045) 628-7983'],
        ['After Sales:', '+63 918 854 2749 | +63 918 854 2762'],
        ['Parts:', '+63 918 854 2762'],
        ['Customer Service:', '+63 918 854 2751'],
      ]),
      D('Mazda', 'Mazda Tarlac', 'McArthur Highway, San Sebastian, Tarlac City, Tarlac, Philippines 2300', [
        ['Business Manager:', '+63 918 854 2302'],
        ['Sales:', '+63 918 854 2344 | +63 45 491 1598'],
        ['Service:', '+63 918 854 2419'],
      ]),
    ],
  },
]

// one flat list, each dealer knows its location
const ALL_DEALERS = REGIONS.flatMap((r) => r.dealers.map((d) => ({ ...d, region: r.id })))
const BRANDS = [...new Set(ALL_DEALERS.map((d) => d.brand))].sort((a, b) => a.localeCompare(b))
const ALL = 'All'

// a line is a phone link only when it has a real number (not "Local Nos: 112" or "... to 42")
const isPhone = (s) => s.replace(/\D/g, '').length >= 9 && !/\bto\b/i.test(s)
const telHref = (s) => `tel:${s.replace(/[^+\d]/g, '')}`
const mapSrc = (d) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(`${d.name} ${d.address}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`

/* ---------- ONE DEALER CARD ---------- */
function DealerCard({ dealer }) {
  const [showMap, setShowMap] = useState(false)

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-neutral-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.25)]">
      {/* red line that grows on hover */}
      <span className="block h-1 origin-left scale-x-0 bg-lag-red transition-transform duration-500 group-hover:scale-x-100" />

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="bg-lag-red px-2.5 py-1 text-[10px] font-bold tracking-[0.15em] text-white uppercase">
            {dealer.brand}
          </span>
          <span className="bg-neutral-100 px-2.5 py-1 text-[10px] font-semibold tracking-[0.15em] text-neutral-500 uppercase">
            {dealer.region}
          </span>
        </div>

        <h2 className="text-xl leading-snug font-normal text-[#222] transition-colors duration-300 group-hover:text-lag-red md:text-2xl">
          {dealer.name}
        </h2>
        <div className="mt-3 mb-4 h-[3px] w-12 rounded bg-lag-red" />

        {/* address */}
        <p className="flex gap-2 text-[14px] leading-6 text-[#666]">
          <svg className="mt-1 shrink-0 text-lag-red" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {dealer.address}
        </p>

        {/* phones */}
        <div className="mt-4 space-y-3 text-[14px] leading-6 text-[#666]">
          {dealer.phones.map((g) => (
            <div key={g.label}>
              <p className="text-[12px] font-bold tracking-wide text-[#999] uppercase">{g.label}</p>
              {g.lines.map((line) =>
                isPhone(line) ? (
                  <a key={line} href={telHref(line)} className="block transition-colors hover:text-lag-red">
                    {line}
                  </a>
                ) : (
                  <span key={line} className="block">{line}</span>
                )
              )}
            </div>
          ))}
          {dealer.email && (
            <div>
              <p className="text-[12px] font-bold tracking-wide text-[#999] uppercase">E-mail:</p>
              <a href={`mailto:${dealer.email}`} className="block break-all transition-colors hover:text-lag-red">
                {dealer.email}
              </a>
            </div>
          )}
        </div>

        {/* map toggle */}
        <button
          type="button"
          onClick={() => setShowMap((s) => !s)}
          aria-expanded={showMap}
          className="group/btn relative mt-6 inline-flex w-fit cursor-pointer items-center gap-2 overflow-hidden border border-lag-red bg-white px-5 py-2.5 text-sm font-semibold tracking-wide text-lag-red uppercase transition-colors duration-500 hover:text-white"
        >
          <span className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover/btn:translate-x-0" />
          <span className="relative">{showMap ? 'Hide map' : 'View map'}</span>
          <svg className={`relative transition-transform duration-300 ${showMap ? 'rotate-180' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {showMap && (
          <div className="mt-4 animate-slide-in overflow-hidden border border-neutral-200">
            <iframe
              src={mapSrc(dealer)}
              title={`${dealer.name} map`}
              loading="lazy"
              className="block h-56 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </div>
    </article>
  )
}

/* ---------- THE PAGE ---------- */
export default function FindDealer() {
  const [mode, setMode] = useState('location') // location | brand
  const [active, setActive] = useState(ALL)
  const [q, setQ] = useState('')

  const options = mode === 'location' ? REGIONS.map((r) => r.id) : BRANDS

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase()
    return ALL_DEALERS.filter((d) => {
      if (active !== ALL && (mode === 'location' ? d.region !== active : d.brand !== active)) return false
      if (!term) return true
      const text = `${d.name} ${d.brand} ${d.region} ${d.address} ${d.phones.flatMap((p) => p.lines).join(' ')}`.toLowerCase()
      return text.includes(term)
    })
  }, [mode, active, q])

  const countOf = (o) =>
    o === ALL
      ? ALL_DEALERS.length
      : ALL_DEALERS.filter((d) => (mode === 'location' ? d.region === o : d.brand === o)).length

  const switchMode = (m) => {
    setMode(m)
    setActive(ALL)
  }

  return (
    <main className="overflow-x-clip">
      <section className="relative bg-[#fcfcfc] py-10 md:py-16">
        {/* soft decoration */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-lag-red/5 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-lag-dark/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* title + Location | Brand switch */}
          <Reveal direction="down">
            <div className="border-b border-neutral-900 pb-4">
              <h1 className="text-3xl font-bold tracking-tight text-[#111] md:text-4xl">
                FIND A DEALER<span className="font-normal">:</span>{' '}
                {['location', 'brand'].map((m, i) => (
                  <span key={m}>
                    {i > 0 && <span className="px-2 font-normal text-neutral-800">|</span>}
                    <button
                      type="button"
                      onClick={() => switchMode(m)}
                      aria-pressed={mode === m}
                      className={`relative cursor-pointer font-normal uppercase transition-colors duration-300 ${mode === m ? 'text-lag-red' : 'text-neutral-400 hover:text-lag-red'}`}
                    >
                      {m}
                      <span className={`absolute -bottom-1 left-0 h-[3px] w-full origin-left bg-lag-red transition-transform duration-500 ${mode === m ? 'scale-x-100' : 'scale-x-0'}`} />
                    </button>
                  </span>
                ))}
              </h1>
            </div>
          </Reveal>

          {/* search */}
          <Reveal direction="up" delay={100}>
            <div className="relative mx-auto mt-8 max-w-xl">
              <svg className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-neutral-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search a dealer, brand, city or number"
                aria-label="Search dealers"
                className="w-full border border-neutral-300 bg-white py-3 pr-10 pl-11 text-[15px] text-[#333] transition focus:border-lag-red focus:ring-2 focus:ring-lag-red/20 focus:outline-none"
              />
              {q && (
                <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xl leading-none text-neutral-400 hover:text-lag-red">
                  ×
                </button>
              )}
            </div>
          </Reveal>

          {/* location / brand tabs */}
          <Reveal direction="up" delay={150}>
            <div key={mode} className="my-8 flex flex-wrap justify-center gap-2">
              {[ALL, ...options].map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setActive(o)}
                  aria-pressed={active === o}
                  className={`flex cursor-pointer items-center gap-2 border px-4 py-2 text-[13px] font-semibold tracking-wide uppercase transition-all duration-300 ${active === o
                    ? 'border-lag-red bg-lag-red text-white'
                    : 'border-neutral-300 bg-white text-[#555] hover:-translate-y-0.5 hover:border-lag-red hover:text-lag-red'
                    }`}
                >
                  {o === ALL ? (mode === 'location' ? 'All locations' : 'All brands') : o}
                  <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${active === o ? 'bg-white/25' : 'bg-neutral-100 text-neutral-500'}`}>
                    {countOf(o)}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          <p className="mb-6 text-sm text-[#888]" aria-live="polite">
            Showing {shown.length} {shown.length === 1 ? 'dealer' : 'dealers'}
            {active !== ALL && <> in <b className="text-[#555]">{active}</b></>}
          </p>

          {/* dealer cards: the reveal replays when the tab or switch changes */}
          {shown.length === 0 ? (
            <p className="py-20 text-center text-[#888]">No dealers found. Try another search.</p>
          ) : (
            <div key={`${mode}-${active}`} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {shown.map((d, i) => (
                <Reveal key={`${d.region}-${d.name}`} direction={i % 2 === 0 ? 'right' : 'left'} delay={(i % 3) * 100} className="h-full">
                  <DealerCard dealer={d} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}