import brochurePdf from '../../../assets/brochures/Xpander-Adv-Brochure.pdf'

export default {
    brandName: 'Mitsubishi',
    backTo: '/brands/mitsubishi',
    name: 'Xpander',
    images: ['xpander gls.png'],
    carScale: 1.3,
    carTop: '-mt-0',
    carBottom: '-mb-6 md:-mb-14',
    noShadow: true,
    brochure: brochurePdf,
    hideVariants: true,
    overview:
        'The all-new XPANDER is equipped with a host of safety features to keep you and your passengers safe. Drive confidently knowing that features such as Active Stability Control (ASC), Traction Control (TCL), Hill Start Assist (HSA), Emergency Stop Signal (ESS) system, Anti-lock Braking System (ABS), and Mitsubishi’s proprietary Reinforced Impact Safety Evolution (RISE) body are there to protect you.',
    specs: [
        {
            groups: [
                {
                    title: 'Performance',
                    rows: [
                        ['Engine Displacement', '1499 cc'],
                        ['Power', '103 hp'],
                        ['Fuel Type', 'Petrol'],
                        ['Torque', '141 Nm'],
                    ],
                },
                {
                    title: 'Dimensions & Capacity',
                    rows: [
                        ['Seating Capacity', '7 Seats'],
                        ['Fuel Tank Capacity (litres)', '45 L'],
                        ['Length', '4475 mm'],
                        ['Ground Clearance', '200 mm'],
                        ['Width', '1750 mm'],
                        ['Height', '1695 mm'],
                    ],
                },
                {
                    title: 'Suspension & Brakes',
                    rows: [
                        ['Front Suspension', 'MacPherson Strut'],
                        ['Rear Suspension', 'Torsion Beam'],
                    ],
                },
                {
                    title: 'Transmission',
                    rows: [
                        ['Gear Box', '5-Speed'],
                        ['Transmission Type', 'Manual'],
                    ],
                },
                {
                    title: 'Engine Details',
                    rows: [
                        ['No. of Cylinders', '4'],
                        ['Valves per Cylinder', '4'],
                        ['Fuel Supply System', 'Direct Injection'],
                    ],
                },
                {
                    title: 'Steering',
                    rows: [
                        ['Steering Type', 'Power'],
                        ['Steering Column', 'Tilt & Telescopic'],
                        ['Turning Radius', '5.2 m'],
                        ['Adjustable Steering Column', 'Yes'],
                    ],
                },
            ],
        },
    ],
    variants: [],
}