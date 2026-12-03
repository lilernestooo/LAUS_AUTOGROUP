import brochurePdf from '../../../assets/brochures/Volkswagen-Crafter-1.pdf'

export default {
    brandName: 'Volkswagen',
    backTo: '/brands/volkswagen',
    name: 'Crafter',
    images: ['VOLKSWAGEN-crafter-min.png'],
    carScale: 1.2,
    carTop: '-mt-0',
    carBottom: '-mb-0',
    noShadow: true,
    brochure: brochurePdf,
    overview: 'Volkswagen Crafter',
    specs: [
        {
            name: 'Volkswagen Crafter',
            rows: [
                ['Engine', '4-Cylinder, In-Line, Common Rail Bi-Turbo Direct Injection Diesel Engine'],
                ['Transmission', '6-Speed Manual Transmission'],
                ['Suspension', 'With Comfort Rear Suspension'],
                ['Doors', '4'],
            ],
        },
    ],
    variants: [],
}