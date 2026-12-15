/**
 * Central content & configuration for the Euro EDGE website.
 * Edit prices, specs, contact details and copy here — pages read from this file.
 */

export const site = {
  name: 'Euro EDGE',
  legalName: 'Euro EDGE Sp. z o.o.',
  tagline: 'Rugged NVIDIA Jetson Orin edge compute for uncrewed systems and industrial automation.',
  // TODO: replace with the real company contact details before launch.
  email: 'sales@euro-edge.eu',
  city: 'Poland, EU',
  url: 'https://euro-edge.eu',
};

export const nav = [
  { href: '/compute/', label: 'Compute' },
  { href: '/switch/', label: 'Multi-Comm Switch' },
  { href: '/applications/', label: 'Applications' },
  { href: '/customization/', label: 'Customization' },
  { href: '/quality/', label: 'Quality' },
  { href: '/resources/', label: 'Resources' },
];

/** Indicative pricing in EUR, excl. VAT (source: business plan v5). */
export const pricing = {
  nano: 2200,
  nx: 4200,
  milConnectors: 150,
  switch: 2200,
  nre: 15000,
  customMinQty: 25,
  /** [minQty, discount] — indicative only, confirmed in the formal quote. */
  volume: [
    [50, 0.15],
    [25, 0.1],
    [10, 0.05],
  ] as [number, number][],
};

export const eur = (n: number) => '€' + Math.round(n).toLocaleString('en-US');

export const heroStats = [
  { value: '157', unit: 'TOPS', label: 'Orin NX 16GB, max' },
  { value: 'IP68', unit: '', label: 'Milled 6061-T6 housing' },
  { value: '12–60', unit: 'V', label: 'Surge-protected input' },
  { value: '0', unit: 'fans', label: '40 W+ passive cooling' },
  { value: '3', unit: 'weeks', label: 'Standard lead time' },
];

export const computeSpecs = {
  tiers: {
    nano: [
      ['Compute', 'NVIDIA Jetson Orin Nano 8GB'],
      ['AI performance', 'Up to 67 TOPS (Super Mode)'],
      ['Indicative price', 'from €2,200, excl. VAT'],
    ],
    nx: [
      ['Compute', 'NVIDIA Jetson Orin NX 16GB'],
      ['AI performance', 'Up to 157 TOPS'],
      ['Indicative price', 'from €4,200, excl. VAT'],
    ],
  },
  common: [
    ['Module interface', '260-pin SO-DIMM, ready for Orin Nano 2 and Jetson Thor'],
    ['Power input', '12–60 V DC (12 V, 24 V, 14S Li-ion / 16S LiFePO4), surge protection, ideal-diode OR-ing'],
    ['Video input', '4× differential analog, ADV7282A-M → MIPI CSI-2, hardware I2P deinterlacing'],
    ['Networking', 'Integrated gigabit Ethernet switch'],
    ['Fieldbus', 'Galvanically isolated CAN and RS-485 (Modbus)'],
    ['Safety MCU', 'STM32 hardware watchdog, peripheral power keys, ignition sense'],
    ['Enclosure', 'Milled 6061-T6 aluminium, anodized, IP67/IP68, internal EMI partition'],
    ['Connectors', 'Sealed M12 or MIL-circular'],
    ['Cooling', 'Passive thermal pedestal, 40 W+ budget, zero fans'],
    ['Mounting', 'Integrated 3D-printed corner dampers, bolt-on'],
    ['Environmental', 'Designed for MIL-STD-810H shock and vibration testing'],
    ['Software', 'Ubuntu / JetPack BSP, V4L2 capture and STM32 power drivers'],
    ['Radios', 'None. Wired only; radios live in the Multi-Comm Switch'],
    ['Compliance', 'CE, EU Certificate of Origin, NDAA-compliant component sourcing'],
  ],
};

export const switchSpecs = [
  ['Ports', '6–8 × rugged gigabit Ethernet, managed switch + router'],
  ['WAN bonding', 'Packet-level bonding & failover: Starlink + 2× 5G/LTE + Ethernet or IP-mesh'],
  ['Power outputs', 'Dedicated 24 V and 48 V outputs with solid-state eFuses'],
  ['Remote control', 'Network-switchable power-cycling per output'],
  ['Expansion', '2–3 × M.2 B-key / E-key bays behind a sealed, shielded service hatch'],
  ['Stacking', 'Interlocking rails + sealed Ethernet and power link to the Compute module'],
  ['Enclosure', 'Compact milled aluminium, IP67, M12 connectors'],
  ['Indicative price', 'from €2,200, excl. VAT'],
];

export const applications = [
  {
    id: 'uav',
    tag: 'UAV',
    title: 'Aerial inspection & mapping',
    image: 'uav',
    intro: 'Multirotor and fixed-wing platforms for energy, infrastructure and survey work.',
    points: [
      ['Vibration-proof', 'Corner dampers isolate high-frequency vibration without a separate isolation plate.'],
      ['Clean analog video', 'Differential inputs reject ground bounce from ESCs and motors, so there are no stripes or sync drop-outs.'],
      ['Light & passive', 'No fans to fail or ingest dust. The sealed housing handles rain and salt spray.'],
    ],
  },
  {
    id: 'usv',
    tag: 'USV',
    title: 'Autonomous maritime survey',
    image: 'usv',
    intro: 'Uncrewed surface vessels for hydrography, environmental monitoring and offshore operations.',
    points: [
      ['IP68 sealed', 'Double O-ring seals with compression stops. Every unit is leak-tested.'],
      ['Always connected', 'The Multi-Comm Switch bonds Starlink and 5G for continuous telemetry offshore.'],
      ['Remote recovery', 'Power-cycle a frozen terminal from shore over the eFuse outputs.'],
    ],
  },
  {
    id: 'ugv',
    tag: 'UGV',
    title: 'Agri-robotics & field robots',
    image: 'ugv',
    intro: 'Tracked and wheeled ground robots for agriculture, logistics and inspection.',
    points: [
      ['48 V native', 'The 12–60 V input runs straight from 14S/16S packs, with no extra DC-DC converter.'],
      ['Industrial buses', 'Isolated CAN and RS-485 for motor controllers and implements.'],
      ['Mud, dust, rain', 'Fanless and sealed, with M12 connectors that survive washdown.'],
    ],
  },
  {
    id: 'industrial',
    tag: 'Industrial',
    title: 'Automation, elevators & SCADA',
    image: 'industrial',
    intro: 'Machine vision and control at the edge of dusty, demanding process environments.',
    points: [
      ['Edge AI on site', 'Up to 157 TOPS for multi-camera inspection without cloud latency.'],
      ['Modbus ready', 'RS-485 / Modbus and a gigabit switch for sensor arrays.'],
      ['Dust-tight', 'IP67 sealing for grain-elevator and process environments.'],
    ],
  },
] as const;

export const qaSteps = [
  ['Incoming inspection', 'Every board from our EMS partners is inspected under a stereo microscope to IPC-A-610 Class 3.'],
  ['Power & bus test', 'Programmable 0–80 V sweep, surge behaviour, CAN and RS-485 loop-back on every unit.'],
  ['Precision assembly', 'In our ESD-protected (EPA) area: thermal pads, torque-controlled fasteners, M12 crimping, corner dampers.'],
  ['Dry leak test', 'Pressure-decay leak testing. No water immersion, so no hidden moisture is left in connector threads.'],
  ['Thermal audit', 'Thermal-camera inspection at a sustained 40 W GPU load.'],
  ['Firmware & burn-in', 'BSP flashing, watchdog verification and a recorded burn-in log.'],
  ['CE label & origin', 'Serialised nameplate, EU Declaration of Conformity and EU Certificate of Origin.'],
];

export const customTimeline = [
  ['Week 0', 'Discovery call', 'Your vehicle, power system, cameras and harness.'],
  ['Week 1', 'Requirements & DFM', 'Fixed specification and quote; NRE agreed.'],
  ['Weeks 2–4', 'CAD & BSP', 'Connectors, damper geometry, thermal tuning, software image.'],
  ['Week 5', 'Pilot build', 'Assembly plus leak, thermal and EMC verification.'],
  ['Week 6', 'Fleet delivery', 'CE-marked units shipped from Poland.'],
];

export const resources = [
  { id: 'ds-compute', title: 'Rugged Compute datasheet', kind: 'PDF', note: 'Specs, I/O, dimensions' },
  { id: 'ds-switch', title: 'Multi-Comm Switch datasheet', kind: 'PDF', note: 'Ports, bonding, power outputs' },
  { id: 'step-compute', title: 'Rugged Compute 3D model', kind: 'STEP', note: 'For your CAD integration' },
  { id: 'guide-integration', title: 'Integration guide', kind: 'PDF', note: 'Pinout, mounting, harnessing' },
  { id: 'guide-bsp', title: 'BSP quick-start', kind: 'PDF', note: 'JetPack image, V4L2, watchdog' },
  { id: 'cert-pack', title: 'Compliance pack', kind: 'ZIP', note: 'CE DoC, origin, test summaries' },
];

export const faqs = [
  ['Can I buy a single unit for evaluation?', 'Yes. Choose 1–2 units in the configurator. Evaluation units ship in about 3 weeks after the proforma invoice is paid.'],
  ['Do you sell through an online shop?', 'No. Every order is reviewed by a systems engineer so we can confirm compatibility with your vehicle, then you get a formal quote and proforma invoice.'],
  ['Which software is included?', 'A clean Ubuntu / JetPack BSP with video capture (V4L2) and power-management drivers. You install your own application and mission software.'],
  ['Do you ship outside the EU?', 'Yes, subject to standard export screening. The Compute module has no radios, which keeps shipping simple. Locally certified modems go into the Switch in the destination country.'],
  ['How fast is customization?', 'For fleets of 25+ units we deliver modified hardware in about 6 weeks, for a one-off NRE of €15,000.'],
];
