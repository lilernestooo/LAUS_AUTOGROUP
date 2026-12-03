import brochurePdf from '../../../assets/brochures/k2500-v2.pdf'

export default {
    brandName: 'Kia',
    backTo: '/brands/kia',
    name: 'Kia K2500',
    images: ['K2500.png'], // change to your real file name in src/assets/kia
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: '-mb-6 md:-mb-14',
    noShadow: true,
   brochure: brochurePdf,
    //hideBrochure: true,
    hideVariants: true,
    overview: `Wider, longer, faster… simply better

The K2500 is the latest generation of the brand’s long standing K-series trucks. Its sufficient loading capacity, class-leading engine and brake performance, aerodynamic styling and focus on driver refinements help you focus on the work at hand.`,
    specs: [
        {
            name: 'K2500 Panoramic 2.5L 4×4 Dual AC',
            rows: [
                ['Engine', 'A2-2.5 WGT'],
                ['Transmission', 'M6R1 (6-Speed Manual Transmission)'],
                ['Suspension', 'Front: Torsion Bar Spring with Stabilizer\nRear: Multi-leaf Spring\nRear Shock Absorber: Gas Type'],
                ['Brakes', 'Type: Hydraulic Service Brake\nFront: Disc\nRear: Drum'],
                ['Audio', 'AM/FM, Aux-In & USB with 2-Speakers'],
                ['Seating Capacity', '21'],
                ['Colors', 'Clear White'],
            ],
        },
    ],
    variants: [],
}