import { useMemo, useState } from 'react'
import Reveal from '../components/Reveal'
import { isBrandActive } from '../config/brands'

/* ---------- DATA ----------
   D(brand, name, address, [[label, 'line | line'], ...], email)
   Lines with a real phone number become tap-to-call links; the rest ("Local Nos: 112", "to 42") stay plain text. */
const D = (brand, name, address, phones, email, map) => ({
  brand,
  name,
  address,
  email,
  map, 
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
      D('Chevrolet', 'Chevrolet Baguio', '125 Marcos Highway, Brgy. Poblacion, Tuba, Benguet, Philippines 2603', [
        ['Mobile No:', '+63 918 854 2708'],
      ]),
      D(
        'Geely',
        'Geely Baguio',
        'Marcos Highway, Poblacion, Tuba, Benguet, Philippines',
        [
          ['Sales:', '0999 229 6756'],
          ['Sales Hours:', 'Monday – Friday: 08:30AM – 05:30PM | Saturday: 08:30AM – 05:00PM | Sunday: Closed'],
          ['Parts Hours:', 'Monday – Friday: 08:30AM – 05:30PM | Saturday: 08:30AM – 05:00PM | Sunday: Closed'],
        ],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2985.41751162439!2d120.55818757380442!3d16.38852833081362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3391a1c0eec11aed%3A0xc85c9b44bd88ed3f!2sGeely%20Baguio!5e1!3m2!1sen!2sph!4v1798438712759!5m2!1sen!2sph'
      ),
    ],
  },
  {
    id: 'Bataan',
    dealers: [
      D('Haima', 'Haima Bataan', 'Roman Highway, Palihan, Hermosa, Bataan, Philippines 2111', [
        ['Trunk Line:', '+63 47 491 4501'],
        ['Mobile No:', '+63 918 854 2943'],
        ['Service & Parts:', '+63 47 491 4501'],
      ]),
      D('Hyundai', 'Hyundai Bataan', 'Roman Highway, Culis, Hermosa, Bataan, Philippines', [
        ['Sales:', '+63 919 065 6405'],
      ]),
            D(
        'Suzuki',
        'Suzuki Auto Bataan',
        'Mac Arthur Highway, Palihan, Hermosa, Bataan, Philippines 2111',
        [
          ['Sales:', '+63 918 854 2793 | +63 931 010 4013 | +63 998 579 8935 | +63 949 760 1350 | +63 930 269 0666'],
          ['Service Head:', '+63 918 854 2749'],
          ['Customer Relation:', '+63 909 498 4445'],
          ['Business Manager:', '+63 918 854 2750'],
        ],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3007.9381120563557!2d120.46857237376952!3d14.848339370965801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396688327afd6d1%3A0xd776554df95e278e!2sSuzuki%20Auto%20Bataan!5e1!3m2!1sen!2sph!4v1798425114210!5m2!1sen!2sph'
      ),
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
        ['Sales CRM:', '0998-587-8557'],
        ['Sales Department:', '0928-559-2107 | 0918-854-2716 | 0918-854-2168'],
        ['Trunk Line:', '+63 44 711 2895 to 97'],
        ['Service CRM:', '0918-854-2764 | 0919-087-5833'],
        ['Service Department:', '0918-854-2612 | 0998-587-8556'],
        ['Parts Department:', '0918-854-2712'],
      ]),
      //D('Haima', 'Haima Baliwag', 'DRT Highway, Pagala, Baliwag, Bulacan, Philippines 3006 (in front of SM Baliwag)', [
        //['Sales:', '+63 918 854 2907'],
        //['After Sales:', '+63 998 587 8231'],
      //]),
      //D('Haima', 'Haima Marilao', 'McArthur Highway, Tabing Ilog, Marilao, Bulacan, Philippines 3006', [
        //['Mobile No:', '+63 918 854 2386'],
      //]),
      D('Kia', 'Kia Baliwag', 'DRT Highway, Pagala, Baliuag, Bulacan, Philippines 3006', [
        ['Sales:', '+63 918 854 2412'],
        ['After Sales:', '+63 998 587 8231'],
        ['Landline Number:', '044 764 7337'],
      ]),
      D('Kia', 'Kia Malolos', 'Capitol Building 2, MacArthur Highway, Malolos, Bulacan, Philippines 3000', [
        ['Business Manager:', '+63 918 854 2412'],
      ]),
      D('Hyundai', 'Hyundai Baliwag', 'DRT Highway, Baliwag, Bulacan, Philippines 3006', [
        ['Sales:', '+63 919 065 6402'],
        ['Service:', '+63 918 854 2650 | +63 998 584 7987'],
        ['Customer Relation:', '+63 918 854 2996'],
        ['Business Manager:', '+63 918 854 2376'],
      ]),
      D(
        'Hyundai',
        'Hyundai Trucks and Buses Baliwag',
        'DRT Highway, Baliwag, Bulacan, Philippines',
        [
          ['Trunk Line:', '+63 44 766 4867'],
          ['Sales:', '+63 999 223 0304'],
          ['Service:', '+63 918 854 2650'],
          ['Parts:', '+63 918 854 21309'], 
        ],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3006.278687731381!2d120.90043807377211!3d14.967103168001398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x339701689347e507%3A0x9171020e7b4ca145!2sHyundai%20Trucks%20and%20Buses%20Baliwag!5e1!3m2!1sen!2sph!4v1798425259952!5m2!1sen!2sph'
      ),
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
        ['Trunk Line:', '+63 77 617 1063'],
        ['Sales:', '+63 918 854 2276'],
        ['Service:', '+63 919 062 1429'],
        ['Parts & Accessories:', '+63 918 854 2275'],
        ['Customer Relation:', '+63 917 570 5992'],
        ['Business Manager:', '+63 918 854 2300'],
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
    ],
  },
  {
    id: 'Isabela',
    dealers: [
      D('Ford', 'Ford Isabela', 'City Road, Dubinan East, Santiago City, Isabela, Philippines 3311', [
        ['Trunk Line:', '+63 78 305 0337'],
        ['Sales:', '+63 918 854 2782'],
        ['Service:', '+63 998 587 8244'],
        ['Customer Relation:', '+63 918 854 2398'],
        ['Parts:', '+63 919 065 0025'],
        ['Business Manager:', '+63 928 550 0803'],
        ['Deputy Business Manager:', '+63 918 854 2374'],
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
      D(
        'Geely',
        'Geely La Union',
        'National Highway, Tabtabungao, Rosario, La Union, Philippines',
        [
          ['Sales:', '0920 950 7486'],
          ['Sales Hours:', 'Monday – Friday: 08:30AM – 05:30PM | Saturday: 08:30AM – 05:00PM | Sunday: Closed'],
          ['Parts Hours:', 'Monday – Friday: 08:30AM – 05:30PM | Saturday: 08:30AM – 05:00PM | Sunday: Closed'],
        ],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2987.9518297610816!2d120.46232657379993!3d16.222327335323733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x339173d1827c8187%3A0x9de1505fff0a710a!2sGeely%20La%20Union!5e1!3m2!1sen!2sph!4v1798438955575!5m2!1sen!2sph'
      ),
    ],
  },
  {
    id: 'Metro Manila',
    dealers: [
      D('Ford', 'Ford Libis', '186 E. Rodriguez Jr. Ave., Bagumbayan, Quezon City, Philippines 1110', [
        ['Sales:', '+63 918 854 2730 | +63 918 854 2292'],
        ['Service:', '+63 998 587 8331'],
        ['Customer Service:', '+63 998 954 2814 | +63 917 898 3673 | +63 918 854 2728 | +63 908 874 6734'],
        ['Parts:', '+63 918 854 2740 | +63 918 854 2239'],
        ['Operations:', '+63 918 854 2724 | +63 918 854 2730'],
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
        ['Trunk Line:', '+63 75 523 7777 | +63 75 515 5577'],
        ['Sales:', '+63 918 854 2423 | +63 918 854 2424'],
        ['Service:', '+63 918 854 2718 | +63 998 587 8203'],
        ['Parts:', '+63 918 854 2309'],
        ['Customer Relation:', '+63 918 854 2422'],
        ['Business Manager:', '+63 918 854 2370'],
      ]),
      D('Ford', 'Ford Dagupan', 'Lucao District, Dagupan City, Philippines 2400', [
        ['Trunk Line:', '+63 75 522 2222'],
        ['Sales:', '+63 918 854 2197'],
        ['Service:', '+63 918 854 2452'],
        ['Customer Relation:', '+63 918 854 2145 | +63 918 854 2301'],
        ['Business Manager:', '+63 918 854 2948'],
      ]),
      D('Haima', 'Haima Urdaneta', 'McArthur Highway, Urdaneta City, Pangasinan, Philippines 2428', [
        ['Sales:', '+63 918 854 2755 | +63 918 854 2942'],
      ]),
      //D('Haima', 'Haima Calasiao', 'MacArthur Highway, Calasiao, Pangasinan, Philippines', [
        //['Sales:', '+63 918 854 2755 | +63 998 587 8663'],
        //['Customer Service:', '+63 998 587 8663'],
      //]),
      D(
        'Jetour',
        'Jetour Calasiao',
        'Mc Arthur Highway, Brgy. Ambonao, Calasiao, Pangasinan, Philippines 2418',
        [
          ['Sales:', '0918-854-2755 | 0998-587-8663'],
          ['Service Department & CRM:', '0918-854-2942 | 0998-587-8199'],
          ['Landline:', '(075) 653-5336'],
        ],
        '', 
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2990.982042485301!2d120.365331575135!3d16.021403884651043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3391429595ef8cdd%3A0x5dcc0b7c55fe608c!2sJetour%20Auto%20Calasiao!5e1!3m2!1sen!2sph!4v1797406802164!5m2!1sen!2sph'
      ),
      D('Kia', 'Kia Pangasinan', 'McArthur Highway, Barangay Ambonao, Calasiao, Pangasinan, Philippines 2418', [
        ['Sales Department:', '+63 918 854 2456 | +63 918 854 2346'],
        ['Service Department:', '+63 918 854 2378'],
        //['Parts:', '+63 925 881 9097'],
        //['Customer Service:', '+63 918 854 2410'],
      ]),
      
      D('Mazda', 'Mazda Dagupan', 'Lucao District, Dagupan City, Philippines 2400', [
        ['Sales:', '+63 918 854 2713 | +63 918 854 2936'],
        ['Service:', '+63 918 854 2380'],
        ['Customer Relation:', '+63 919 065 0314'],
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
        D(
        'Carmix',
        'Carmix Pampanga',
        'Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000',
        [
          ['Trunk Line:', '+63 45 861 4775 | +63 45 961 7746'],
          ['Sales Manager:', '+63 918 854 2477'],
          ['Sales Admin:', '+63 999 223 2438'],
          ['Business Manager:', '+63 918 854 2215'],
          ['Business Manager / Consultant:', '+63 918 854 2231'],
        ],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3005.327589036124!2d120.6751701737733!3d15.034759266302444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f71491b6b3df%3A0xd7deabdb78da7cdd!2sCarmix%20Pampanga!5e1!3m2!1sen!2sph!4v1798419671752!5m2!1sen!2sph'
      ),
      D('FUSO', 'Carworld FUSO Pampanga', 'FUSO Carworld Pampanga Building, Jose Abad Santos Avenue, Macabacle, Bacolor, Pampanga, Philippines 2001', [
        ['Sales:', '+63 998 587 8280 | +63 998 587 8275 | +63 998 587 8485 | +63 920 980 3844 | +63 920 980 3903'],
        ['Service & Parts:', '+63 928 514 5728 | +63 998 587 8278 | +63 998 587 8277 | +63 918 854 2957'],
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
        ['Service:', '+63 998 587 8486 | +63 998 967 0827'],
        ['Customer Service:', '+63 998 967 2757 | +63 998 966 8937'],
        ['Parts:', '+63 998 967 0826'],
        ['Branch Manager:', '+63 998 590 0383'],
      ]),
      D('Kia', 'Kia Clark', 'LGC Automotive Services Building, M.A. Roxas Avenue, Clark, Pampanga, Philippines', [
        ['Landline:', '(045) 499 8040'],
        ['Sales:', '0919 065 0045 | 0998 587 8260 | 0998 587 8259'],
        ['Service Advisor:', '0998 595 5875'],
        ['Customer Relation:', '0998 981 0597'],
        ['Business Manager:', '0998 587 8258'],
      ]),

      D('Suzuki', 'Suzuki Auto Clark Satellite', 'LGC Automotive Services Bldg., M.A. Roxas Highway, Clark Freeport Zone 2009, Pampanga', [
        ['Sales:', '+63 920 989 6901 | +63 919 065 0046'],
        ['After Sales / Parts:', '+63 998 565 9104'],
        ['Customer Relation:', '+63 920 943 9750'],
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
        ['Sales:', '+63 919 065 0041'],
        ['Service:', '+63 919 065 0029'],
        ['Customer Relation:', '+63 919 065 0028'],
      ]),
      D('Haima', 'Haima Pampanga', 'Jose Abad Santos Avenue, City of San Fernando, Pampanga, Philippines 2000', [
        ['Sales Admin:', '+63 998 591 5540'],
        ['After Sales:', '+63 999 885 0919'],
        ['Service:', '+63 918 854 2975'],
        ['Parts / Customer Relation:', '+63 998 591 5541'],
        ['Business Manager:', '+63 918 854 2215'],
      ]),
      D('Geely', 'Geely Pampanga', 'Jose Abad Santos Avenue, Macabacle, Bacolor, Pampanga', [
        ['Sales:', '0918 854 2766'],
      ]),
            D(
        'Chery',
        'Chery Bacolor',
        'Jose Abad Santos Avenue, Bacolor, Pampanga, Philippines 2001',
        [
          ['Sales:', '0919 065 0051 | 0919 065 6710 | 0919 065 6711 | 0999 226 6049 | 0998 862 7899'],
          ['Service:', '0918 854 2943'],
          ['Customer Relation:', '0918 854 2263'],
          ['Business Manager:', '0918 854 2256'],
        ],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3005.517028916214!2d120.66601307377255!3d15.021307266640958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f7e35fecfe47%3A0xe31e6b851227f5f9!2sChery%20Bacolor!5e1!3m2!1sen!2sph!4v1797926045568!5m2!1sen!2sph'
      ),
      D(
        'BAIC',
        'BAIC Bacolor',
        'Jose Abad Santos Avenue (JASA), Brgy. Cabalantian, Bacolor, Pampanga',
        [
          ['Hotline:', '0917 189 2242'],
          ['Contact No:', '0920 972 9027'],
        ],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3005.5340692533673!2d120.6656305737722!3d15.020096666671085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f700676d1613%3A0xf809e4e02e89f396!2sBAIC%20Bacolor!5e1!3m2!1sen!2sph!4v1797209597797!5m2!1sen!2sph'
      ),
      D(
        'Omoda & Jaecoo',
        'Omoda & Jaecoo Clark',
        'LGC Automotive Services Bldg., Manuel A. Roxas Highway, Clark Freeport Zone, Pampanga 2009',
        [['Mobile No:', '0919 062 0753']],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3003.42655631183!2d120.56350187377603!3d15.169105062908288!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f30063b658b9%3A0x2db407d448660596!2sOmoda%20%26%20Jaecoo%20Clark!5e1!3m2!1sen!2sph!4v1797209953468!5m2!1sen!2sph'
      ),
      D(
        'Omoda & Jaecoo',
        'Omoda & Jaecoo San Fernando',
        '2MRM+55X, Jose Abad Santos Ave, San Fernando, 2000 Pampanga', 
        [
          ['Sales Head:', '+63 999 223 0313'],
          ['Sales Admin:', '+63 998 591 5540'],
          ['After Sales:', '+63 999 885 0919'],
          ['Service:', '+63 918 854 2975'],
          ['Parts / Customer Relation:', '+63 998 591 5541'],
          ['Business Manager:', '+63 918 854 2215'],
        ],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3005.246663295546!2d120.6804226737731!3d15.040502166158213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f700439a6125%3A0x35e062cdb610954d!2sOmoda%20Jaecoo%20San%20Fernando!5e1!3m2!1sen!2sph!4v1798422556240!5m2!1sen!2sph'
      ),
      D(
        'Jetour',
        'Jetour Auto Dau',
        'Tire City Bldg., McArthur Highway, Dau, Mabalacat, Pampanga, Philippines 2009',
        [['Sales:', '0919 065 7246']],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3003.3522958843796!2d120.58518527377583!3d15.174329462775553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396ed8f1981a4eb%3A0xd8d2f7620c47fd03!2sJetour%20Auto%20Dau!5e1!3m2!1sen!2sph!4v1797406829473!5m2!1sen!2sph'
      ),
      D(
        'Lynk & Co',
        'Lynk & Co Angeles',
        'Mc Arthur Hiway, corner San Pablo Street, Brgy. Claro M. Recto, Angeles City, Pampanga, Philippines 2009',
        [['Sales:', '0918 854 2111']],
        undefined, // no email
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3003.731789923489!2d120.59144007377562!3d15.147612663453252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396f38f723cdb2f%3A0x1984a7818d470cf0!2sLynk%20%26%20Co%20Auto%20Angeles!5e1!3m2!1sen!2sph!4v1797406875297!5m2!1sen!2sph'
      ),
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
      //D('Changhe', 'Changhe Automobile Angeles', 'McArthur Highway, corner San Pablo St., Brgy. Claro M. Recto, Angeles City, Pampanga', [
        //['Telephone:', '(045) 409 0794'],
        //['Mobile:', '+63 918 854 2386'],
      //]),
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
        ['Sales:', '+63 998 966 8707'],
        ['Service:', '+63 998 587 8247 | +63 918 854 2466'],
        ['Customer Relation:', '+63 918 854 2934 | +63 919 003 6317'],
        ['Operations:', '+63 918 854 2322'],
      ]),
      D('Haima', 'Haima Tarlac', 'MacArthur Highway, Tarlac City, Tarlac, Philippines 2300', [
        ['Sales:', '+63 999 223 0315 | (045) 628-7983'],
        ['After Sales:', '+63 918 854 2749 | +63 918 854 2762'],
        ['Parts:', '+63 918 854 2762'],
        ['Customer Service:', '+63 918 854 2751'],
      ]),
      D('Mazda', 'Mazda Tarlac', 'McArthur Highway, San Sebastian, Tarlac City, Tarlac, Philippines 2300', [
        ['Landline:', '+63 45 923 9509'],
        ['Sales:', '+63 918 854 2325 | +63 918 854 2184'],
        ['Service Head:', '+63 918 854 2419'],
        ['Customer Relation:', '+63 999 221 8013'],
        ['Business Manager:', '+63 918 854 2302'],
      ]),
    ],
  },
]

// one flat list, each dealer knows its location.
// Built when the page opens, so switched-off brands (src/config/brands.js) are left out.
const getDealerData = () => {
  const regions = REGIONS
    .map((r) => ({ ...r, dealers: r.dealers.filter((d) => isBrandActive(d.brand)) }))
    .filter((r) => r.dealers.length > 0) // a location with no dealers left disappears too
  const all = regions.flatMap((r) => r.dealers.map((d) => ({ ...d, region: r.id })))
  const brands = [...new Set(all.map((d) => d.brand))].sort((a, b) => a.localeCompare(b))
  return { regions, all, brands }
}
const ALL = 'All'

// a line is a phone link only when it has a real number (not "Local Nos: 112" or "... to 42")
const isPhone = (s) => s.replace(/\D/g, '').length >= 9 && !/\bto\b/i.test(s)
const telHref = (s) => `tel:${s.replace(/[^+\d]/g, '')}`
const mapSrc = (d) =>
  d.map ||
  `https://maps.google.com/maps?q=${encodeURIComponent(`${d.name} ${d.address}`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`

/* ---------- ONE DEALER CARD ---------- */
function DealerCard({ dealer }) {
  const [showMap, setShowMap] = useState(false)

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-neutral-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.25)]">
      <span className="block h-1 origin-left scale-x-0 bg-lag-red transition-transform duration-500 group-hover:scale-x-100" />

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-lag-red px-3 py-1 text-[10px] font-bold tracking-[0.15em] text-white uppercase">
            {dealer.brand}
          </span>
          <span className="rounded-full bg-neutral-100 px-3 py-1 text-[10px] font-semibold tracking-[0.15em] text-neutral-500 uppercase">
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

        {/* map + toggle: pinned to the bottom so maps and buttons line up across cards */}
        <div className="mt-auto pt-6">
          {showMap && (
            <div className="mb-4 animate-slide-in overflow-hidden border border-neutral-200">
              <iframe
                src={mapSrc(dealer)}
                title={`${dealer.name} map`}
                loading="lazy"
                className="block h-56 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowMap((s) => !s)}
            aria-expanded={showMap}
            className="group/btn relative inline-flex w-fit cursor-pointer items-center gap-2 overflow-hidden border border-lag-red bg-white px-5 py-2.5 text-sm font-semibold tracking-wide text-lag-red uppercase transition-colors duration-500 hover:text-white"
          >
            <span className="absolute inset-0 -translate-x-full bg-lag-red transition-transform duration-500 ease-out group-hover/btn:translate-x-0" />
            <span className="relative">{showMap ? 'Hide map' : 'View map'}</span>
            <svg className={`relative transition-transform duration-300 ${showMap ? 'rotate-180' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}

export default function FindDealer() {
  const [mode, setMode] = useState('location') 
  const [active, setActive] = useState(ALL)
  const data = useMemo(getDealerData, [])

  const options = mode === 'location' ? data.regions.map((r) => r.id) : data.brands

  const shown = useMemo(
    () =>
      data.all.filter((d) =>
        active === ALL ? true : mode === 'location' ? d.region === active : d.brand === active
      ),
    [mode, active, data]
  )

  const countOf = (o) =>
    o === ALL
      ? data.all.length
      : data.all.filter((d) => (mode === 'location' ? d.region === o : d.brand === o)).length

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
                <span className="font-normal text-lag-red uppercase">Location</span>
                <span className="px-2 font-normal text-neutral-800">|</span>
                <span className="font-normal text-lag-red uppercase">Brand</span>
              </h1>
            </div>
          </Reveal>

          <Reveal direction="up" delay={150}>
                <div key={mode} className="my-8 flex flex-wrap justify-center gap-2">
                  {[ALL, ...options].map((o) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setActive(o)}
                      aria-pressed={active === o}
                      className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold tracking-wide uppercase transition-all duration-300 ${active === o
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
            <p className="py-20 text-center text-[#888]">No dealers found.</p>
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