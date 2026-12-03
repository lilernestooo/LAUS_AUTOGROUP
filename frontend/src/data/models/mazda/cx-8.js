import brochurePdf from '../../../assets/brochures/CX-8-Brochure.pdf'

export default {
    brandName: 'Mazda',
    backTo: '/brands/mazda',
    name: 'Mazda CX-8',
    images: ['MAZDA-CX8.png'],
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: '-mb-12 md:-mb-20',
    noShadow: true, // the photo already has its own ground shadow
    brochure: brochurePdf,
    overview: `Mazda CX-8 Diesel brings you all the versatility you expect in a seven-seat SUV
but with smaller dimensions that don’t compromise on interior space or comfort.`,
    specs: [
        {
            name: 'AWD Exclusive 6-Seater (2-2-2)',
            rows: [
                ['Engine', 'SKYACTIV-G 2.5L'],
                ['Transmission', 'SKYACTIV-DRIVE 6-SPEED with Sport Mode'],
                ['Suspension', 'Front: MacPherson Struts | Rear: Multi-Link'],
                ['Brakes', 'Front: Ventilated Discs | Rear: Solid Discs'],
                ['Audio', '8″Mazda Connect, 2-USB, Bluetooth, DVD, & Smartphone Mirroring, 10-Speaker BOSE® Sound System'],
                ['Seating Capacity', '6'],
            ],
        },
    ],
    variants: [
        {
            name: '2WD Signature 7-Seater (2-3-2)',
            rows: [
                ['Engine', 'SKYACTIV-G 2.5L'],
                ['Transmission', 'SKYACTIV-DRIVE 6-SPEED with Sport Mode'],
                ['Suspension', 'Front: MacPherson Struts | Rear: Multi-Link'],
                ['Brakes', 'Front: Ventilated Discs | Rear: Solid Discs'],
                ['Audio', '8″Mazda Connect, 2-USB, Bluetooth, DVD, & Smartphone Mirroring, 10-Speaker BOSE® Sound System'],
                ['Seating Capacity', '7'],
            ],
        },
    ],
}