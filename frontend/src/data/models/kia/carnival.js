import brochurePdf from '../../../assets/brochures/FA-Carnival_2022-FA-01.pdf'

export default {
    brandName: 'Kia',
    backTo: '/brands/kia',
    name: 'Kia Carnival',
    images: ['carnival.png'], // change to your real file name in src/assets/kia
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: 'mb-0',
    noShadow: true,
    brochure: brochurePdf,
    hideVariants: true,
    overview: `Beauty in capability.

Boldly innovative and undeniably versatile, the all-new 2022 Carnival MPV is built for your bring-it-on life. With best-in-class power and cargo space, a suite of driver assist technologies, practical family-focused innovations, and SUV-inspired design, it’s a radical departure from the usual.`,
    specs: [
        {
            name: '2.2 EX 7-Seater AT',
            rows: [
                ['Engine', 'Smartstream Diesel 2.2L In-Line 4 Cylinders CRDI VGT'],
                ['Transmission', 'Smartstream 8-speed Automatic Transmission'],
                ['Suspension', 'McPherson Strut & Stabilizer | Multi Link'],
                ['Brakes', 'Disc Front & Rear'],
                ['Seating Capacity', '7'],
                ['Colors', 'Snow White Pearl, Astra Blue, Aurora Black Pearl'],
            ],
        },
    ],
    variants: [],
}