import brochurePdf from '../../../assets/brochures/PEUGEOT_5008_Brochure-web.pdf'

export default {
    brandName: 'Peugeot',
    backTo: '/brands/peugeot',
    name: 'Peugeot 5008',
    images: ['PEUGOT_5008.png'],
    carScale: 1.3,
    carTop: '-mt-0',
    carBottom: '-mb-6 md:-mb-14',
    noShadow: true,
    brochure: brochurePdf,
    hideVariants: true,
    overview:
        'New Peugeot 5008 SUV\nThe New Peugeot 5008 SUV drives you to bold new heights: From enhanced design to improved features, Peugeot continues its vision for excellence in manufacturing and innovation—bringing strength and character to the New 5008 SUV with premium sensation down to the details.',
    specs: [
        {
            rows: [
                ['Engine', '1.6L Twin Scroll Turbo High Pressure (THP)'],
                ['Transmission', '6-Speed Automatic (AT6 III)'],
                ['Drivetrain', 'Front Wheel Drive'],
                ['Displacement', '1,598 cc'],
                ['Output', '165 Hp / 6,000 RPM'],
                ['Torque', '240 NM / 1,400 RPM'],
                ['Wheel and Tire size', '18” Detroit Diamond Alloy wheel, 225 / 55 R18'],
                ['Advanced Grip Control', '4 grip modes: Normal, Sand, Mud, Snow'],
                ['Hill Start Assist', 'Electric parking brake with Hill Assist'],
                ['Hill Assist Descent Control', 'Standard'],
                ['Cruise Control', 'Programmable cruise control and speed limiter'],
                [
                    'Advanced Driver Assistance Systems (ADAS)',
                    'Active lane keeping assist and correction, active blind spot monitoring, driver attention warning, VisioPark 1 (180-degree reverse camera), programmable cruise control and speed limiter, speed limit information',
                ],
                ['ISOFIX', 'Standard'],
            ],
        },
    ],
    variants: [],
}