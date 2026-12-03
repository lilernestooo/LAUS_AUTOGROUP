import brochurePdf from '../../../assets/brochures/T-Cross.pdf'

export default {
    brandName: 'Volkswagen',
    backTo: '/brands/volkswagen',
    name: 'T-Cross',
    images: ['VOLKSWAGEN-TCross.jpg'],
    scene: true,
    brochure: brochurePdf,
    overview:
        'The new T-Cross\nWhen you meet the T-Cross, you’ll see that it’s so much more than just a small SUV.',
    specs: [
        {
            name: 'T-CROSS 180 MPI AT S',
            rows: [
                ['Engine', '4-Cylinder, In-Line, Multi Point Fuel Injection Gasoline Engine'],
                ['Transmission', '6-Speed Automatic Transmission'],
                ['Displacement (cc)', '1,498'],
                ['Fuel Tank Capacity', '43 L'],
                ['Drivetrain', 'Front Wheel Drive'],
                ['Suspension', 'McPherson Independent / Composite Torsion Beam Semi-Independent'],
                ['Brakes', 'Front Ventilated Disc and Rear Disc'],
                ['Tires', '205/60 R16'],
                ['Wheels', '16″ Alloy'],
            ],
        },
    ],
    variants: [
        {
            name: 'T-CROSS 180 MPI AT SE',
            rows: [
                ['Engine', '4-Cylinder, In-Line, Multi Point Fuel Injection Gasoline Engine'],
                ['Transmission', '6-Speed Automatic Transmission'],
                ['Displacement (cc)', '1,498'],
                ['Fuel Tank Capacity', '43 L'],
                ['Drivetrain', 'Front Wheel Drive'],
                ['Suspension', 'McPherson Independent / Composite Torsion Beam Semi-Independent'],
                ['Brakes', 'Front Ventilated Disc and Rear Disc'],
                ['Tires', '205/55 R17'],
                ['Wheels', '17″ Alloy'],
            ],
        },
    ],
}