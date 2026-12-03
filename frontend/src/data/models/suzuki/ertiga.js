import brochurePdf from '../../../assets/brochures/ertiga.jpg'

export default {
    brandName: 'Suzuki',
    backTo: '/brands/suzuki',
    name: 'Suzuki Ertiga Hybrid',
    images: ['Ertiga-Hybrid_.jpg'],
    carScale: 1.2,
    carTop: 'mt-0',
    carBottom: '-mb-0',
    noShadow: true,
    brochure: brochurePdf,
    overview:
        'A REFRESH FROM ONE OF SUZUKI’S MOST POPULAR AND FASTEST-SELLING CARS,\nAlto 800 exhibits a “wavefront” designed exterior with elegant and smooth long curves.\nStyled around key concepts of safety and utility, the Alto 800 exudes a refined exterior look and feel with fresh and spacious interior.',
    specs: [
        {
            name: 'Alto Deluxe M/T',
            rows: [
                ['Engine', 'DOHC 16V WITH VVT'],
                ['Transmission', '5 Speed Manual – AT'],
                ['Suspension', 'Mc Pherson Strut with Torsion anti-roll bar/ 3 -Link Rigid w/ coil Spring'],
                ['Brakes', 'Ventilated disc/ Leading & Trailing Drum'],
                ['Audio', 'AM/FM in dash CD Player'],
                ['Seating Capacity', '4'],
                [
                    'Colors',
                    'Snow White Pearl-Silky Silver Metallic-Graphite Grey Pearl Metallic-Cool Black Pearl Metallic-Radiant Red Pearl-Burgundy Red Pearl',
                ],
            ],
        },
    ],
    variants: [],
}