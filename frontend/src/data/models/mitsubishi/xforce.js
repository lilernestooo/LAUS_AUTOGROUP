import brochurePdf from '../../../assets/brochures/XFORCE DIGITAL BROCHURE FA 090424.pdf'

export default {
    brandName: 'Mitsubishi',
    backTo: '/brands/mitsubishi',
    name: 'XFORCE',
    images: ['xforce.png'],
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: '-mb-6 md:-mb-14',
    brochure: brochurePdf,
    noShadow: true,
    hideVariants: true,
    overview:
        'Gear up for your everyday adventure with superior driving performance that exceeds expectations.',
    specs: [
        {
            name: 'GT 1.5G 2WD CVT',
            groups: [
                {
                    title: 'Highlights',
                    rows: [
                        ['Fuel', '1.5L Unleaded'],
                        ['Transmission', 'CVT'],
                        ['Engine Type', 'D4 MPI VVT'],
                    ],
                },
                {
                    title: 'Key Features',
                    rows: [
                        [
                            'Features',
                            [
                                'CVT',
                                'Tire pressure monitoring system',
                                'Leading car departure notification',
                                'Forward collision mitigation (vehicle sensing only)',
                                'Adaptive cruise control',
                                'Blindspot Warning System (BSW)',
                                'Parking sensor (rear)',
                                '8″ Color LCD Instrument Cluster Display',
                                '12.3″ Smart Phone Link Display Audio (SDA) Touchscreen',
                            ].join('\n'),
                        ],
                    ],
                },
            ],
        },
    ],
    variants: [],
}