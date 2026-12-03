import brochurePdf from '../../../assets/brochures/celerio.jpg'

export default {
    brandName: 'Suzuki',
    backTo: '/brands/suzuki',
    name: 'Suzuki Celerio',
    images: ['SUZUKI-Celerio-min.png'],
    carScale: 1.2,
    carTop: 'mt-0',
    carBottom: '-mb-0',
    noShadow: true,
    brochure: brochurePdf,
    overview:
        'WHEN IT COMES TO INTERIOR SPACE AND COMFORT, CELERIO IS LITERALLY HEAD AND SHOULDERS ABOVE THE REST.\nWith ample room for legs and big ideas, you can stretch out and relax in a stress-free riding environment. And thanks to the intelligent design, getting in and out is just as comfortable.\nA sharp front mask with expansive character lines flow into a rear profile designed for aerodynamics that work to create a stylish silhouette, belying the spacious interior.',
    specs: [
        {
            name: 'Celerio 1.0L Gas A/T',
            rows: [
                ['Engine', '1.0L 3 cylinder 12 valve'],
                ['Transmission', '4-Speed Automatic'],
                ['Suspension', 'Mc Pherson Strut with Torsion anti-roll bar/ 3 -Link Rigid w/ coil Spring'],
                ['Brakes', 'Ventilated Disc/Leading and Trailing Drum'],
                ['Audio', 'Integrated Audio System'],
                ['Seating Capacity', '4'],
                ['Colors', 'Arctic White,Silky Silver,Desert Brown,Fortune Rose, Paradise Blue'],
            ],
        },
    ],
    variants: [
        {
            name: 'Celerio 1.0L Gas M/T',
            rows: [
                ['Engine', '1.0L 3 cylinder 12 valve'],
                ['Transmission', '4-Speed Automatic'],
                ['Suspension', 'Mc Pherson Strut with Torsion anti-roll bar/ 3 -Link Rigid w/ coil Spring'],
                ['Brakes', 'Ventilated Disc/Leading and Trailing Drum'],
                ['Audio', 'Integrated Audio System'],
                ['Seating Capacity', '4'],
                ['Colors', 'Arctic White,Silky Silver,Desert Brown,Fortune Rose, Paradise Blue'],
            ],
        },
    ],
}