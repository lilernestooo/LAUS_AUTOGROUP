import brochurePdf from '../../../assets/brochures/Chevrolet-Tracker-Brochure.pdf'

export default {
  brandName: 'Chevrolet',
  backTo: '/brands/chevrolet',
  name: 'Chevrolet Tracker',
  images: ['Tracker.png'],
  brochure: brochurePdf,
  overview: `Whether it’s work or play, the All-New Chevrolet Tracker is designed to let you make the most out of your every day. With its smart-to-drive features, eco-friendly tech, and a new generation, lightweight engine for high performance, fuel efficiency, and clean emissions, you can do more and be more daily.`,
  specs: [
    {
      name: 'New Tracker LT Redline',
      rows: [
        ['Engine', '1.0L DOHC VVT TURBO'],
        ['Transmission', '6-Speed AT, Manual Mode'],
        ['Suspension', 'MacPherson Strut/Compound Crank Rear Axle'],
        ['Brakes', 'Ventilated Disc/Solid Disc Break'],
        ['Colors', 'Black Meet Kettle Metallic, Summit White, Satin Steel Gray Metallic, Agate Red Metallic'],
      ],
    },
  ],
  variants: [
    {
      name: 'Tracker LS',
      rows: [
        ['Engine', '1.0L DOHC VVT TURBO'],
        ['Transmission', '6-Speed AT, Manual Mode'],
        ['Suspension', 'MacPherson Strut/Compound Crank Rear Axle'],
        ['Brakes', 'Ventilated Disc/Solid Disc Break'],
        ['Colors', 'Black Meet Kettle Metallic, Summit White, Satin Steel Gray Metallic, Agate Red Metallic, Pow Zinga Metallic'],
      ],
    },
  ],
}