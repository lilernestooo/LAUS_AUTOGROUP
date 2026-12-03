import brochurePdf from '../../../assets/brochures/mirage-g4_brochure.pdf'

export default {
    brandName: 'Mitsubishi',
    backTo: '/brands/mitsubishi',
    name: 'Mirage G4',
    images: ['Mirage.png'],
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: '-mb-10 md:-mb-24',
    noShadow: true,
    brochure: brochurePdf,
    overview:
        'The dynamic new look of the Mirage G4 makes a statement. Its clean lines, keen angles, and subtle curves are hard to miss. Even the smaller details have been refined to be just as easy on the eyes. Get ready to turn heads with every drive.',
    specs: [
        {
            name: 'New Mitsubishi Mirage G4 GLS CVT',
            rows: [
                ['Engine', '(3A92) 1.2-Liter 3 In-Line DOHC MIVEC'],
                ['Transmission', 'INVECS-III CVT'],
                ['Suspension', 'Front: MacPherson Strut Coil Spring with Stabilizer | Rear: Torsion Beam'],
                ['Brakes', 'Front: 14″ Ventilated Disc | Rear: 8″ Leading and Trailing Drums'],
                ['Colors', 'Red Metallic, White Solid, Cool Silver Metallic, Titanium Gray Metallic'],
            ],
        },
    ],
    variants: [
        {
            name: 'Mitsubishi Mirage G4 GLX CVT',
            rows: [
                ['Engine', '(3A92) 1.2-Liter 3 In-Line DOHC MIVEC'],
                ['Transmission', 'INVECS-III CVT'],
                ['Suspension', 'Front: MacPherson Strut Coil Spring with Stabilizer | Rear: Torsion Beam'],
                ['Brakes', 'Front: 14″ Ventilated Disc | Rear: 8″ Leading and Trailing Drums'],
                ['Colors', 'Red Metallic, White Solid, Cool Silver Metallic, Titanium Gray Metallic'],
            ],
        },
        {
            name: 'Mitsubishi Mirage G4 GLX M/T',
            rows: [
                ['Engine', '(3A92) 1.2-Liter 3 In-Line DOHC MIVEC'],
                ['Transmission', '5-Speed Manual'],
                ['Suspension', 'Front: MacPherson Strut Coil Spring with Stabilizer | Rear: Torsion Beam'],
                ['Brakes', 'Front: 14″ Ventilated Disc | Rear: 8″ Leading and Trailing Drums'],
                ['Colors', 'Cool Silver Metallic, Titanium Gray Metallic'],
            ],
        },
    ],
}