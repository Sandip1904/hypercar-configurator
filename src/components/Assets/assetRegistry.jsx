export const paintFamilies = [
  { name: 'Rosso Nürburgring', value: '#b00024', finish: 'Metallic' },
  { name: 'Blu Velocity', value: '#1b4cff', finish: 'Pearl' },
  { name: 'Argento Pulse', value: '#d6d9df', finish: 'Gloss' },
  { name: 'Nero Obsidian', value: '#0e1014', finish: 'Matte' },
  { name: 'Verde Corso', value: '#0b6a52', finish: 'Candy' },
  { name: 'Oro Aurora', value: '#d8aa4d', finish: 'Chrome' },
  { name: 'Forged Carbon', value: '#22252f', finish: 'Forged Carbon' },
  { name: 'Violet Prism', value: '#6f4ce7', finish: 'Reflective' }
];

export const wheelStyles = [
  { name: 'Turbine Forged', surface: 'Forged', spokeCount: 10 },
  { name: 'Apex Carbon', surface: 'Carbon', spokeCount: 8 },
  { name: 'Monoblock Race', surface: 'Race', spokeCount: 6 },
  { name: 'Heritage Split', surface: 'Luxury', spokeCount: 12 }
];

export const caliperPalette = ['#f8c440', '#e53f3f', '#45c5ff', '#ffffff', '#71ff89'];

export const interiorThemes = [
  { name: 'Black Alcantara', seat: '#1f2027', stitch: '#d7b06a' },
  { name: 'Saddle Leather', seat: '#7a4c2d', stitch: '#f0dcc4' },
  { name: 'Arctic Carbon', seat: '#dce0eb', stitch: '#1e1f22' },
  { name: 'Rosso Competition', seat: '#63111a', stitch: '#f6d1d7' }
];

export const hotspotContent = {
  engine: {
    title: 'Hybrid V12 Powertrain',
    description: 'Twin-turbocharged V12 paired with a tri-motor torque vectoring system, exposed beneath a floating glass engine cover and forged aluminum lattice.'
  },
  seats: {
    title: 'Carbon Monocoque Seats',
    description: 'One-piece carbon shells wrapped in hand-cut leather and Alcantara with laser-perforated cooling channels and memory foam comfort zones.'
  },
  dashboard: {
    title: 'Digital Driver Environment',
    description: 'Curved performance cluster with configurable telemetry, augmented navigation, and adaptive drive-mode lighting.'
  },
  brakes: {
    title: 'Carbon Ceramic Braking',
    description: '420 mm front discs with forged monoblock calipers, brake-by-wire modulation, and intelligent regenerative blending.'
  },
  spoiler: {
    title: 'Vector Spoiler',
    description: 'Deployable active wing changes angle in real time to balance drag and downforce across braking, cornering, and top-speed scenarios.'
  },
  diffuser: {
    title: 'Ground Effect Diffuser',
    description: 'Multi-channel rear diffuser with thermal shielding and underbody venturi tunnels sculpted for high-speed stability.'
  },
  turbo: {
    title: 'Electric-Assisted Turbos',
    description: 'Fast-spooling compressors supported by anti-lag e-motors for immediate torque delivery and reduced transient response.'
  },
  battery: {
    title: 'Solid-State Battery Assist',
    description: 'Lightweight structural battery pack positioned low in the chassis to support instant torque fill and regenerative recovery.'
  },
  suspension: {
    title: 'Active Suspension',
    description: 'Hydraulically cross-linked dampers and ride-height management continuously tune roll, pitch, and rake for road or track.'
  }
};

export const performanceHighlights = [
  '1480 hp combined system output',
  '0-100 km/h in 2.02 seconds',
  '442 km/h active aero top speed',
  'Carbon monocoque with forged subframes'
];

export const galleryMoments = [
  {
    title: 'Studio Illumination',
    caption: 'Softbox-inspired reflections reveal every sculpted intake and shoulder line.'
  },
  {
    title: 'Night Velocity',
    caption: 'Adaptive LED signatures and underbody reflections dramatize the silhouette after dark.'
  },
  {
    title: 'Cockpit Precision',
    caption: 'A driver-centric command center merges race telemetry with handcrafted luxury.'
  }
];

export const assetReferences = {
  rendering: 'Procedural geometry, dynamic gradients, HDRI studio preset, and physically based materials rendered in real time.',
  audio: 'Generated live with Web Audio synthesis for engine idle, rev, and interaction cues.',
  textures: 'No external placeholder textures. Finishes are built from layered PBR parameters and procedural canvas maps.'
};
