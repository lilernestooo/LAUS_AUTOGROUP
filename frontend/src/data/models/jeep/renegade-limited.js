export default {
    brandName: 'Jeep',
    backTo: '/brands/jeep',
    name: 'Renegade Limited',
    images: ['JEEP-2018-jeep-renegade-limited.png'],
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: 'mb-0',
    noShadow: true,
    hideBrochure: true,
    overviewSpecs: [
        {
            rows: [
                ['Engine', '1.4L 1-4 DOHC'],
                ['Transmission', '6-Speed DDCT'],
                ['Output', '135 Hp a 5,500 rpm'],
                ['Torque', '230 Nm @ 1,750 rpm'],
            ],
        },
    ],
    specs: [
        {
            groups: [
                {
                    title: 'Engine & Transmission',
                    rows: [
                        ['Engine', '1.4L 1-4 DOHC'],
                        ['Transmission', '6-Speed DDCT'],
                        ['Output', '135 Hp a 5,500 rpm'],
                        ['Torque', '230 Nm @ 1,750 rpm'],
                    ],
                },
                {
                    title: 'Safety and Convenience',
                    rows: [
                        [
                            'Features',
                            [
                                'Advanced Brake Assist',
                                'All Speed Traction Control',
                                'Anti-Lock 4-Wheel-Disc Brakes',
                                'Daytime Running Lamp System',
                                'Electric Park Brake',
                                'Electric Power Steering',
                                'Electronic Roll Mitigation',
                                'Electronic Stability Control',
                            ].join('\n'),
                        ],
                    ],
                },
                {
                    title: 'Exterior',
                    rows: [
                        [
                            'Features',
                            [
                                '17X7.0 Aluminum Wheels',
                                '215/60R17 BSW 3-Season Tires',
                                'Black Grille with Bright Surround',
                                'Body Color Door Handles',
                                'Bright Exhaust Tip',
                                'Bright Exterior Mirrors',
                                'Bright Side Roof Rails',
                                'Capless Fuel Filler',
                                'Cornering Front Fog Lamps',
                            ].join('\n'),
                        ],
                    ],
                },
                {
                    title: 'Interior',
                    rows: [
                        [
                            'Features',
                            [
                                '12V Auxiliary Power Outlet',
                                '2nd Row Power Windows',
                                '6 Speakers',
                                '7.0″ Touch Screen Display',
                                'Ambient LED Interior Lighting',
                                'Apple CarPlay',
                                'Automatic Airconditioning with Dual Zone Control',
                                'Cargo Compartment Lamp',
                                'Cargo Tie Down Loops',
                                'Center Rear 3-Point Seat Belt',
                                'Child Seat Anchor System',
                                'Cluster 7.0″ TFT Color Display',
                                'Deluxe Cloth High-Back Bucket Seats',
                                'Driver Assist Handle',
                                'Front & Rear Floor Mats',
                            ].join('\n'),
                        ],
                    ],
                },
            ],
        },
    ],
    variants: [],
}