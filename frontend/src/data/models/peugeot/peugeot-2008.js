import brochurePdf from '../../../assets/brochures/PEUGEOT_2008_SHORT_BROCHURE_A4_FA.pdf'

export default {
    brandName: 'Peugeot',
    backTo: '/brands/peugeot',
    name: 'Peugeot 2008',
    images: ['PEUGOT-2008.png'],
    carScale: 1.3,
    carTop: '-mt-0',
    carBottom: '-mb-6 md:-mb-14',
    noShadow: true,
    brochure: brochurePdf,
    hideVariants: true,
    overview:
        'All NEW PEUGEOT 2008 SUV\nThe New Peugeot 2008 SUV features the 3D i-Cockpit® cluster, a unique system that projects information in staggered layers for an outstanding 3D effect. Fully customisable, the 3D i-Cockpit® can be adapted to show a variety of display modes with crisp and colorful graphics. This instrument panel is positioned high to superimpose the road, so that drivers can safely monitor the panel without taking their eyes off the road.',
    specs: [
        {
            rows: [
                ['Engine Type', '1.2L PureTech, Turbo'],
                ['Displacement', '1,199 cc'],
                ['Transmission', '6-Speed Automatic (AT6 III)'],
                ['Drivetrain', 'Front Wheel Drive'],
                ['Colors', 'Pearl White, Amazonite Grey, Nera Black, Fusion Orange, Nera Black'],
            ],
        },
    ],
    variants: [],
}