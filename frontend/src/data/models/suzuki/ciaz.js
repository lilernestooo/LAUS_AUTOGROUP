import brochurePdf from '../../../assets/brochures/ciaz.jpg'

export default {
    brandName: 'Suzuki',
    backTo: '/brands/suzuki',
    name: 'Suzuki Ciaz',
    images: ['SUZUKI-Ciaz-min.png'],
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: '-mb-12 md:-mb-20',
    noShadow: true,
    brochure: brochurePdf,
    overview:
        'THE CIAZ BLENDS SPORTINESS THAT CONVEYS THE EXPECTATION OF DRIVING AND A STUNNING FEELING OF ELEGANCE.\nIts stylish design elements add a touch of sophistication, and its lean yet expansive body creates an air of exclusivity.\nThe interior of the Ciaz introduces a new dimension in sportiness and elegance that reflects the exterior design. The high-quality instrument panel and upholstery, a wide range of advanced features and amenities enhance travelling comfort and convenience.',
    specs: [
        {
            name: 'Ciaz (GL)',
            rows: [
                ['Engine', 'Dohc 16v with VVT'],
                ['Transmission', '5/MT/4AT'],
                ['Suspension', 'MACPHERSON STRUT WITH COIL SPRING'],
                ['Brakes', 'VENTILATED DISC'],
                ['Audio', 'TOUCHSCREEN AUDIO UNIT W/ NAVIGATION SYSTEM'],
                ['Seating Capacity', '5'],
                [
                    'Colors',
                    'Pearl Snow White,Metallic Star Silver,Metallic Mineral Grey,Pearl Super Black,Prime Dignity Brown',
                ],
            ],
        },
    ],
    variants: [
        {
            name: 'Ciaz (GLX)',
            rows: [
                ['Engine', 'Dohc 16v with VVT'],
                ['Transmission', '4AT'],
                ['Suspension', 'MACPHERSON STRUT WITH COIL SPRING'],
                ['Brakes', 'VENTILATED DISC'],
                ['Audio', 'TOUCHSCREEN AUDIO UNIT W/ NAVIGATION SYSTEM'],
                ['Seating Capacity', '5'],
                [
                    'Colors',
                    'Pearl Snow White,Metallic Star Silver,Metallic Mineral Grey,Pearl Super Black,Prime Dignity Brown',
                ],
            ],
        },
    ],
}