import brochurePdf from '../../../assets/brochures/vwph_touran.pdf'

export default {
    brandName: 'Volkswagen',
    backTo: '/brands/volkswagen',
    name: 'Touran',
    images: ['VOLKSWAGEN-Touran-min.png'],
    carScale: 1.3,
    carTop: '-mt-0',
    carBottom: '-mb-6 md:-mb-14',
    noShadow: true,
    brochure: brochurePdf,
    overview: 'Volkswagen Touran',
    specs: [
        {
            name: 'Highline 2.0 TDI DSG',
            rows: [
                ['Engine', '4-Cylinder, In-Line, Common Rail Turbo Direct Injection Diesel Engine'],
                ['Transmission', '6-Speed DSG Transmission'],
                ['Suspension', 'With Front and Rear Stabilizers'],
                ['Brakes', '15″ Front and Rear Disc Brakes'],
                ['Audio', 'RCD 310, Radio, CD, MP3, USB, Aux-in'],
                ['Seating Capacity', '5'],
                ['Colors', 'Blue, Black'],
            ],
        },
    ],
    variants: [
        {
            name: 'Comfortline 2.0 TDI DSG',
            rows: [
                ['Engine', '4-Cylinder, In-Line, Multi Point Fuel Injection Gasoline Engine'],
                ['Transmission', '6-Speed DSG Transmission'],
                ['Suspension', 'With Front and Rear Stabilizers'],
                ['Brakes', '15″ Front and Rear Disc Brakes'],
                ['Audio', 'RCD 310, Radio, CD, MP3, USB, Aux-in'],
                ['Seating Capacity', '5'],
                ['Colors', 'Blue, Black'],
            ],
        },
    ],
}