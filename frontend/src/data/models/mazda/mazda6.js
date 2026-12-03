import brochurePdf from '../../../assets/brochures/Mazda6-Brochure.pdf'

export default {
    brandName: 'Mazda',
    backTo: '/brands/mazda',
    name: 'Mazda6',
    images: ['MAZDA-MAZDA6.jpg'], // placeholder: replace with the real detail photo file name
    carScale: 1.3,
    carTop: 'mt-0',
    carBottom: '-mb-12 md:-mb-20', // the photo is shorter than the viewer box: pulls the buttons up (more negative = smaller gap)
    noShadow: true, // the photo already has its own ground shadow
    brochure: brochurePdf,
    overview: `Inspired expression of Mazda’s Soul of Motion design theme achieves a new level of refinement inside and out, in both design and performance.
The pure form of excitement zooms ahead!`,
    specs: [
        {
            name: 'Mazda 6 SKYACTIV-DRIVE 6-Speed Automatic',
            rows: [
                ['Engine', 'In-line, 4 Cylinder DOHC, 16-Valve'],
                ['Transmission', 'SKYACTIV-DRIVE 6 speed automatic'],
                ['Suspension', 'Front: MacPherson Strut | Rear: Independent Multi-Link'],
                ['Brakes', 'Front: Ventilated Disc | Rear: Solid Disc'],
                [
                    'Audio',
                    'AM/FM Radio & CD In-Dash, with AUX &USB(MP3/WMA/AAC) Standard System with TFT Colour Display & 6 Speakers, Standard Bluetooth Hands-Free System',
                ],
                ['Seating Capacity', '5'],
                ['Colors', 'Soul Red Metallic, Meteor Grey Mica, Jet Black Mica, Aluminium Metallic, Snowflake White Pearl Mica'],
                [
                    'Special Feature',
                    'Mazda 6(i-STOP(Idling Stop System), i-ELOOP Regenerative Braking System)',
                ],
            ],
        },
    ],
    variants: [],
}