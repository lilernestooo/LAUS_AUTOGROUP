import brochurePdf from '../../../assets/brochures/traveller-digital-new-brochure.380631.pdf'

export default {
    brandName: 'Peugeot',
    backTo: '/brands/peugeot',
    name: 'Peugeot Traveller',
    images: ['PEUGOT-Traveller.png'],
    carScale: 1.3,
    carTop: '-mt-0',
    carBottom: '-mb-6 md:-mb-14',
    noShadow: true,
    brochure: brochurePdf,
    hideVariants: true,
    overview:
        'PEUGEOT Traveller\nEnjoy a fresh approach to travelling with the PEUGEOT Traveller Premium MPV. Distinctive design, expert handling, up to 7-seats, BlueHDi Diesel engines, and the latest technology all work in harmony to offer you relaxing and comfortable journeys.',
    specs: [
        {
            groups: [
                {
                    title: 'Engine',
                    rows: [
                        ['Engine Size', '2.0 L'],
                        ['Displacement', '1,997 cc'],
                        ['Number of Cylinders', '4'],
                        ['Number of Valves', '16'],
                        ['Transmission Category', '6-speed automatic'],
                    ],
                },
                {
                    title: 'Performance',
                    rows: [
                        ['Drivetrain', 'Front-Wheel Drive'],
                        ['Max Output (HP)', '150 hp @ 4,000 rpm'],
                        ['Max Torque (nm)', '370 Nm @ 2,000 rpm'],
                        ['Acceleration Rate', 'n/a'],
                        ['Top Speed', 'n/a'],
                    ],
                },
                {
                    title: 'Dimensions',
                    rows: [
                        ['Length', '4,956 mm'],
                        ['Width', '1,920 mm'],
                        ['Height', '1,940 mm'],
                        ['Wheelbase', '3,275 mm'],
                        ['Turning Circle', '12.4 m'],
                        ['Ground Clearance', '165 mm'],
                        ['Wading Depth', 'n/a'],
                        ['Trunk Capacity', 'n/a'],
                        ['Max Cargo', 'n/a'],
                        ['Number of Doors', '5'],
                        ['Number of Seats', '8'],
                    ],
                },
            ],
        },
    ],
    variants: [],
}