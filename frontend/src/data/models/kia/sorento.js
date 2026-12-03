import brochurePdf from '../../../assets/brochures/FA-Sorento_2021b.pdf'

export default {
    brandName: 'Kia',
    backTo: '/brands/kia',
    name: 'Kia Sorento',
    images: ['Sorento.png'],
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: 'mb-0',
    noShadow: true,
    brochure: brochurePdf,
    hideVariants: true,
    overview: `To develop the next-generation powertrain ‘Smartstream’, we put emphasis on designing optimized structure, introducing state-of-the-art technologies for improved combustion efficiency, and combining elemental technologies for synergy.`,
    specs: [
        {
            name: '2.2 EX AT 4×2 & 2.2 SX AT 4×2',
            rows: [
                ['Engine', 'Smartstream Diesel 2.2L In-Line 4 Cylinders CRDI VGT'],
                ['Transmission', 'Smartstream 8-speed Dual Clutch Transmission'],
                ['Suspension', 'McPherson Strut & Stabilizer / Multi-link'],
                ['Brakes', 'Disc/Disc'],
                ['Audio', 'AM/FM Radio, CD, MP3, Aux-In and USB Ports, iPod-ready with 6 speakers'],
                ['Seating Capacity', 'Seven (7)'],
                ['Colors', 'Silky Silver, Snow White Pearl, Aurora Black Pearl'],
            ],
        },
    ],
    variants: [],
}