import brochurePdf from '../../../assets/brochures/dzire.jpg'

export default {
    brandName: 'Suzuki',
    backTo: '/brands/suzuki',
    name: 'Suzuki Dzire',
    images: ['SUZUKI-Dzire-min.png'],
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: '-mb-12 md:-mb-20',
    noShadow: true,
    brochure: brochurePdf,
    overview:
        'GIVE IN TO DZIRE\nTHIS DESIGN FORM OF THE DZIRE ACCENTUATES A SIGNATURE SEDAN STYLE WITH ITS SLEEK AND ELEGANT LINES. ITS EXQUISITE LOOK AND FLOWING LINES WITH FINELY CRAFTED ACCENTS TRULY GIVE AN AUTHENTIC SEDAN LOOK.',
    specs: [
        {
            matrix: {
                columns: ['GL – M/T', 'GL+ Auto Gear Shift'],
                groups: [
                    {
                        title: 'Engine',
                        rows: [
                            ['FUEL TYPE', ['Gasoline', 2]],
                            ['TYPE (ENGINE)', ['K12M', 2]],
                            ['NO. OF CYLINDERS', ['4', 2]],
                            ['NO. OF VALVES', ['16', 2]],
                            ['DISPLACEMENT', ['1,197 cc', 2]],
                            ['MAX. OUTPUT', ['82 hp @ 6,000 rpm', 2]],
                            ['MAX. TORQUE', ['113 Nm @ 4,200 rpm', 2]],
                            ['FUEL DISTRIBUTION', ['Multipoint Injection', 2]],
                            ['TYPE (TRANSMISSION)', '5 MT', '5 Speed AGS (Auto Gear Shift)'],
                            ['VALVE TRAIN', ['Direct Action Intake VVT', 2]],
                        ],
                    },
                    {
                        title: 'Chassis',
                        rows: [
                            ['STEERING', ['Rack & Pinion w/ Power Assist', 2]],
                            ['BRAKES FRONT', ['Ventilated Disc', 2]],
                            ['BRAKES REAR', ['Drum, Leading & Trailing', 2]],
                            ['SUSPENSION FRONT', ['MacPherson Strut w/ Coil Spring', 2]],
                            ['SUSPENSION REAR', ['Torsion Beam w/ Coil Spring', 2]],
                            ['TIRES', ['185 / 65 R15', 2]],
                            ['WHEELS', ['Alloy', 2]],
                            ['SPARE TIRE', ['Temporary', 2]],
                        ],
                    },
                ],
            },
        },
    ],
    variants: [],
}