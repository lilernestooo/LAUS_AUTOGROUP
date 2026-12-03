import brochurePdf from '../../../assets/brochures/FA-Seltos-2023.pdf'

export default {
    brandName: 'Kia',
    backTo: '/brands/kia',
    name: 'Kia Seltos',
    images: ['Kia-SeltosMain-1024x768.png'], // change to your real file name in src/assets/kia
    carScale: 1.2,
    carTop: 'mt-0',
    carBottom: '-mb-6 md:-mb-14',
    noShadow: true,
    brochure: brochurePdf,
    overview: `The New SELTOS
Our Latest Global Crossover`,
    specs: [
        {
            groups: [
                {
                    title: 'Engine and Transmission',
                    rows: [
                        ['Displacement (cc)', '1,497'],
                        ['Max Power (bhp@rpm)', '115/6,300'],
                        ['Max Torque (nm@rpm)', '144/4,500'],
                        ['Engine', 'Smartstream 1.5L In-Line 4 Cylinders, DOHC, Gasoline'],
                        ['Transmission', 'Intelligent Variable Transmission'],
                        ['Steering', 'Motor Driven Power Steering'],
                        ['Brakes', 'Disc / Disc'],
                        ['Suspension', 'McPherson Strut & Stabilizer / Coupled Torsion Beam Axle'],
                        ['Seating Capacity', '5'],
                    ],
                },
            ],
        },
    ],
    variants: [],
}