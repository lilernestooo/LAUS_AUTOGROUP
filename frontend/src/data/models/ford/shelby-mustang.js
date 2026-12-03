import brochurePdf from '../../../assets/brochures/Ford-Mustang-Brochure.pdf'

export default {
    brandName: 'Ford',
    backTo: '/brands/ford',
    name: 'Ford Shelby Mustang',
    images: ['vehicle-1.png'],
    brochure: brochurePdf,
    overview: `The new Mustang is designed to custom-fit the way you drive, down to the last detail. From the look of the instrument panel to the sound of its growl to the way it feels taking a curve, this legend was born to make your own.`,
    specs: [
        {
            name: '2021 Mustang Shelby® GT500®',
            rows: [
                ['Engine', '5.2L Supercharged Cross Plane Crank V8'],
                ['Transmission', 'Tremec® 7-Speed Dual Clutch Transmission'],
                ['Suspension', '(Front) Double-ball-joint MacPherson strut with stabilizer bar with MagneRide® Damping system | (Rear) Integral-link independent with coil springs and stabilizer bar. with MagneRide® Damping system.'],
                ['Brakes', 'Power 4-Wheel Disc; Anti-Lock System with Traction Control'],
                ['Seating Capacity', '4'],
            ],
        },
    ],
    variants: [],
}