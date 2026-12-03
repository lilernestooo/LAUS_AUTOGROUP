export default {
    brandName: 'Mitsubishi',
    backTo: '/brands/mitsubishi',
    name: 'Versa Van',
    images: ['versa van.png'],
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: '-mb-10 md:-mb-24',
    hideBrochure: true,
    hideVariants: true,
    overview:
        'Mitsubishi Motors Philippines Corporation (MMPC) proudly announces the introduction of the new Mitsubishi Versa Van, a much-awaited return of an iconic nameplate that has long been associated with versatility, durability, and dependable performance.',
    specs: [
        {
            name: 'Versa Van',
            groups: [
                {
                    title: 'Highlights',
                    rows: [
                        ['Engine', '16-Valve 2.5L Turbocharged Engine'],
                        ['Seating Capacity', '15-Seat Capacity'],
                        ['Doors', 'Wider Sliding Doors'],
                        ['Fuel Tank Capacity', '65 L'],
                    ],
                },
                {
                    title: 'Key Features',
                    rows: [
                        ['Engine', '2.5-liter turbo diesel engine'],
                        ['Engine Power', '129 HP and 356 Nm of Torque'],
                        ['Load', '1,389 kg payload capacity'],
                        [
                            'Features',
                            [
                                'Easier In & Out',
                                'Stylish Exterior',
                                'Comfort & Practicality',
                                'Safety',
                            ].join('\n'),
                        ],
                    ],
                },
            ],
        },
    ],
    variants: [],
}