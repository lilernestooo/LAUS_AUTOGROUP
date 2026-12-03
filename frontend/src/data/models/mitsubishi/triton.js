import brochurePdf from '../../../assets/brochures/Triton A4 Spec Flyer FA.pdf'

export default {
    brandName: 'Mitsubishi',
    backTo: '/brands/mitsubishi',
    name: 'Triton',
    images: ['triton.png'],
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: '-mb-10 md:-mb-24',
    brochure: brochurePdf,
    noShadow: true,
    hideVariants: true,
    overview:
        'Enhanced suspension, equipped with a new shock-absorption system, guarantees exceptional comfort even in challenging terrains. Powered by a 2.4-litre Bi-Turbo diesel engine, featuring a ‘2-stage’ turbo for a robust 204PS and 470Nm maximum torque, unleash a ride that’s not just responsive but more powerful than ever before.',
    specs: [
        {
            name: 'Athlete 4WD AT',
            groups: [
                {
                    title: 'Highlights',
                    rows: [
                        ['Fuel', '2.4L Diesel'],
                        ['Drive', '4WD Automatic'],
                        ['Transmission', '6-Speed Auto with Sport Mode'],
                        ['Engine Type', 'D4 I/C 2T/C (EXTRA HIGH POWER)'],
                    ],
                },
                {
                    title: 'Key Features',
                    rows: [
                        ['Engine', '4N16 (2440cc) D4 I/C 2T/C'],
                        ['Engine Power', 'Extra high power'],
                        ['Exhaust Emission Regulation', 'EURO5B'],
                        ['Transmission', 'V6AWH (6A/T)'],
                        ['Transfer', 'Super select 4WD II'],
                        ['Power Steering Type', 'E.P.S (electric power steering)'],
                        ['Locking System', 'Keyless entry system'],
                        ['Center Display', 'SDA DISP (9″, touch)'],
                    ],
                },
                {
                    title: 'Driving Aids',
                    rows: [
                        [
                            'Features',
                            [
                                'Transmission Sport mode',
                                'Hill start assist system',
                                'Traction control',
                                'Active yaw control (brake control)',
                            ].join('\n'),
                        ],
                    ],
                },
            ],
        },
    ],
    variants: [],
}