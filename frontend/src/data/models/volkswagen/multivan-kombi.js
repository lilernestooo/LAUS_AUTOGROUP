import brochurePdf from '../../../assets/brochures/MultivanKombi.pdf'

export default {
    brandName: 'Volkswagen',
    backTo: '/brands/volkswagen',
    name: 'Multivan Kombi',
    images: ['VOLKSWAGEN-Kombi-min.png'],
    carScale: 1.3,
    carTop: '-mt-0',
    carBottom: '-mb-6 md:-mb-14',
    noShadow: true,
    brochure: brochurePdf,
    overview:
        'The Multivan Kombi is ideal for families, companies and social groups. It’s the smartest way to transport up to seven people in comfort and style. With this Multivan Kombi, you’re ready to go the distance. Afterall, who knows where your next venture may take you?',
    specs: [
        {
            name: 'Multivan Kombi 330 TDI DSG',
            rows: [
                ['Engine', 'Turbo Common Rail Direct Injection 4-Cylinder Diesel Engine'],
                ['Transmission', '7-Speed Direct Shift Gearbox (DSG) with Tiptronic Function and Coasting Feature'],
                ['Suspension', 'McPherson Independent / Semi-Trailing Independent Rear Axle with Coil Spring and Anti-Roll Bar'],
                ['Brakes', 'Front Ventilated Disc and Rear Disc'],
                ['Colors', 'Reflex Silver Metallic, Starlight Blue Metallic, Black Pearlescent'],
            ],
        },
    ],
    variants: [],
}