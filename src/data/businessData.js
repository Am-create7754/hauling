/**
 * IRONRIDGE HAULING & TRANSPORT — CENTRAL BUSINESS DATA
 * -----------------------------------------------------------------------------
 * This is a DEMONSTRATION website for a fictional company.
 * Every phone number, email, address, credential, specification, testimonial and
 * service area below is SAMPLE CONTENT. Edit this file (and only this file) to
 * adapt the site for a real business. Fields marked `isPlaceholder: true` render
 * with a visible "demo" marker until they are replaced and the flag is removed.
 */

export const business = {
  name: 'IronRidge Hauling & Transport',
  shortName: 'IronRidge',
  legalSuffix: 'Hauling & Transport',
  tagline: 'Built to Haul. Driven to Deliver.',
  city: 'Houston',
  state: 'TX',
  region: 'Greater Houston',

  // 555-01xx numbers are reserved for fictional use in North America.
  phone: {
    display: '(713) 555-0148',
    href: 'tel:+17135550148',
    isPlaceholder: true,
  },
  email: {
    display: 'dispatch@ironridge-demo.com',
    href: 'mailto:dispatch@ironridge-demo.com',
    isPlaceholder: true,
  },
  address: {
    line1: '0000 Sample Industrial Blvd',
    line2: 'Houston, TX 77000',
    isPlaceholder: true,
  },
  hours: [
    { days: 'Mon – Fri', time: '6:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '7:00 AM – 12:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  hoursNote: 'Sample hours — confirm with the business.',

  credentials: {
    usdot: { label: 'USDOT', value: '0000000', isPlaceholder: true },
    mc: { label: 'MC', value: '000000', isPlaceholder: true },
  },

  // Leave url empty until a real profile exists; the UI will mark it as pending.
  googleProfileUrl: '',

  social: [
    { name: 'Facebook', url: '' },
    { name: 'Instagram', url: '' },
    { name: 'LinkedIn', url: '' },
  ],
}

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#quote' },
]

export const trustPoints = [
  {
    icon: 'ShieldCheck',
    title: 'Fully Licensed & Insured',
    text: 'Coverage details available on request.',
  },
  {
    icon: 'Truck',
    title: 'Commercial Hauling Services',
    text: 'Contractor, commercial and residential loads.',
  },
  {
    icon: 'HardHat',
    title: 'Experienced Operators',
    text: 'Drivers who know active job sites.',
  },
  {
    icon: 'CalendarClock',
    title: 'Reliable Scheduling',
    text: 'Clear dispatch windows, confirmed in advance.',
  },
]

export const materials = [
  'Sand',
  'Gravel',
  'Crushed Stone',
  'Topsoil',
  'Asphalt / Millings',
  'Dirt / Fill',
  'Construction Debris',
  'Other',
]

export const services = [
  {
    id: 'aggregate',
    number: '01',
    title: 'Aggregate Hauling',
    short: 'Sand, gravel, crushed stone and other construction materials.',
    description:
      'Pit-to-site delivery of the base materials every project starts with. We coordinate pickup at your supplier and drop where your crew needs it, sized to your pour, pad or base course.',
    materials: ['Masonry & concrete sand', 'Pea gravel & washed rock', 'Crushed limestone & flex base', 'Rip rap & drainage stone'],
    idealFor: 'Site prep, foundations, driveways, drainage',
    image: '/images/svc-aggregate',
    alt: 'Conveyor stacking crushed aggregate into a stockpile at a materials yard',
    formMaterial: 'Gravel',
  },
  {
    id: 'asphalt',
    number: '02',
    title: 'Asphalt & Millings',
    short: 'Transportation of asphalt, recycled millings and paving materials.',
    description:
      'Hauling that keeps pace with the paver. Recycled millings for lots and private roads, removal of milled material from resurfacing jobs and transport of paving materials on a coordinated schedule.',
    materials: ['Recycled asphalt millings', 'Milled material removal', 'Base & paving materials'],
    idealFor: 'Parking lots, private roads, resurfacing crews',
    image: '/images/svc-asphalt',
    alt: 'Dump truck feeding an asphalt paver during a road resurfacing project',
    formMaterial: 'Asphalt / Millings',
  },
  {
    id: 'dirt',
    number: '03',
    title: 'Dirt & Topsoil',
    short: 'Excavation materials, fill dirt, topsoil and landscaping loads.',
    description:
      'Bringing material in or taking spoils out. Select fill, screened topsoil and excavation haul-off for builders, landscapers and property owners who need a site brought to grade.',
    materials: ['Select & common fill', 'Screened topsoil', 'Excavation spoils haul-off', 'Landscape soil blends'],
    idealFor: 'Grading, pads, landscaping, backfill',
    image: '/images/svc-dirt',
    alt: 'End dump trailer raised and unloading material on a cleared site',
    formMaterial: 'Dirt / Fill',
  },
  {
    id: 'site',
    number: '04',
    title: 'Construction Site Hauling',
    short: 'Material movement and transportation for construction projects.',
    description:
      'Dedicated trucks for active job sites. On-site and off-site material movement scheduled around your phases, so the excavator never waits on a truck and the superintendent never waits on a call back.',
    materials: ['Phase-based material moves', 'Multi-truck daily runs', 'On-site relocation of stockpiles'],
    idealFor: 'General contractors, developers, civil crews',
    image: '/images/svc-site',
    alt: 'End dump truck unloading large stone at a construction site at sunset',
    formMaterial: 'Other',
  },
  {
    id: 'equipment',
    number: '05',
    title: 'Equipment Transportation',
    short: 'Transport for compact and mid-size equipment within our trailer capacity.',
    description:
      'Moving the machines between yards and job sites. Loads are matched to the equipment trailer configuration in our sample fleet; oversize moves requiring permits or escorts are referred out rather than over-promised.',
    materials: ['Skid steers & compact track loaders', 'Backhoes & mini excavators', 'Attachments & site equipment'],
    idealFor: 'Contractors relocating equipment between sites',
    image: '/images/svc-equipment',
    alt: 'Motor grader secured on a lowboy equipment trailer',
    formMaterial: 'Other',
    note: 'Capability depends on the final fleet — confirm before advertising.',
  },
  {
    id: 'debris',
    number: '06',
    title: 'Debris & Site Cleanup',
    short: 'Transportation of eligible construction debris and site materials.',
    description:
      'Clearing concrete, masonry, broken asphalt and inert construction debris to approved disposal or recycling facilities. Hazardous or regulated materials are not accepted.',
    materials: ['Concrete & masonry rubble', 'Broken asphalt', 'Inert site debris'],
    idealFor: 'Demolition clean-up, renovation, lot clearing',
    image: '/images/svc-debris',
    alt: 'Dump truck loaded with concrete debris outside a new commercial building',
    formMaterial: 'Construction Debris',
  },
]

/** Fleet specifications are SAMPLE figures. Replace with the operator's verified data. */
export const fleet = [
  {
    id: 'tandem',
    name: 'Tandem Axle Dump Truck',
    category: 'Dump Truck',
    description:
      'The everyday workhorse. Maneuverable enough for residential drives and tight commercial sites, with the capacity for steady aggregate and fill runs.',
    image: '/images/fleet-tandem',
    alt: 'Tandem axle dump truck driving on a suburban road',
    specs: [
      { label: 'Configuration', value: 'Tandem rear axle' },
      { label: 'Sample capacity', value: '12 – 16 cu yd' },
      { label: 'Best for', value: 'Residential & tight-access sites' },
      { label: 'Materials', value: 'Aggregate, fill, topsoil' },
    ],
  },
  {
    id: 'triaxle',
    name: 'Tri-Axle Dump Truck',
    category: 'Dump Truck',
    description:
      'Higher legal payload for bigger material moves. The go-to for commercial pads, road base and multi-load days where fewer trips matter.',
    image: '/images/fleet-triaxle',
    alt: 'Yellow tri-axle dump truck parked at the roadside',
    specs: [
      { label: 'Configuration', value: 'Tri-axle with lift axle' },
      { label: 'Sample capacity', value: '16 – 20 cu yd' },
      { label: 'Best for', value: 'Commercial & civil projects' },
      { label: 'Materials', value: 'Crushed stone, base, millings' },
    ],
  },
  {
    id: 'flatbed',
    name: 'Flatbed Truck',
    category: 'Flatbed',
    description:
      'For palletized and bundled materials that do not belong in a dump body — pipe, block, pavers and site supplies delivered secured and tarped.',
    image: '/images/fleet-flatbed',
    alt: 'Flatbed truck hauling a tarped load on a two-lane road',
    specs: [
      { label: 'Configuration', value: 'Tractor & flatbed trailer' },
      { label: 'Sample deck length', value: '48 ft' },
      { label: 'Best for', value: 'Palletized & bundled loads' },
      { label: 'Materials', value: 'Pipe, block, pavers, supplies' },
    ],
  },
  {
    id: 'lowboy',
    name: 'Heavy Equipment Trailer',
    category: 'Equipment Trailer',
    description:
      'Low-deck trailer for relocating compact and mid-size machines between yards and job sites, loaded and chained by operators who do it every week.',
    image: '/images/fleet-lowboy',
    alt: 'Backhoe loader secured on a low-deck equipment trailer',
    specs: [
      { label: 'Configuration', value: 'Low-deck equipment trailer' },
      { label: 'Sample capacity', value: 'Up to 35,000 lb' },
      { label: 'Best for', value: 'Site-to-site equipment moves' },
      { label: 'Equipment', value: 'Skid steers, backhoes, mini-ex' },
    ],
  },
]

export const differentiators = [
  {
    icon: 'CalendarClock',
    title: 'Dependable Scheduling',
    text: 'You get a confirmed window, not a "sometime Tuesday." If something on the road changes, dispatch calls you before your crew notices.',
  },
  {
    icon: 'HardHat',
    title: 'Experienced Operators',
    text: 'Drivers who understand job-site etiquette: where to stage, how to spot a dump, and when to wait for the flagger.',
  },
  {
    icon: 'Wrench',
    title: 'Job-Ready Equipment',
    text: 'Trucks inspected and maintained on a routine schedule so the truck that shows up is the truck that finishes the day.',
  },
  {
    icon: 'Radio',
    title: 'Direct Communication',
    text: 'One number reaches dispatch. No call centers, no ticket queues — a person who knows where your load is.',
  },
]

/** SAMPLE service areas. Confirm actual coverage with the business before launch. */
export const serviceAreas = [
  { name: 'Houston', coords: [29.7604, -95.3698], note: 'Home base · city-wide service', primary: true },
  { name: 'Katy', coords: [29.7858, -95.8245], note: 'West along I-10' },
  { name: 'Sugar Land', coords: [29.6197, -95.6349], note: 'Southwest via US-59 / I-69' },
  { name: 'The Woodlands', coords: [30.1658, -95.4613], note: 'North along I-45' },
  { name: 'Pasadena', coords: [29.6911, -95.2091], note: 'East via SH-225' },
  { name: 'Pearland', coords: [29.5636, -95.286], note: 'South via SH-288' },
  { name: 'Cypress', coords: [29.9691, -95.6972], note: 'Northwest along US-290' },
]

export const gallery = [
  { src: '/images/g-paving', alt: 'Aerial view of a dump truck supporting a residential street paving crew', caption: 'Residential street paving', tag: 'Asphalt' },
  { src: '/images/g-dump-orange', alt: 'Dump truck travelling along a tree-lined road', caption: 'Out on the route', tag: 'Fleet' },
  { src: '/images/g-aerial-site', alt: 'Aerial view of an excavator loading a dump truck on a dirt site', caption: 'Excavation haul-off', tag: 'Site Work' },
  { src: '/images/g-crusher', alt: 'Mobile crusher producing crushed stone aggregate', caption: 'Crushed stone production', tag: 'Aggregate' },
  { src: '/images/g-enddump', alt: 'End dump trailer raised over a pile of boulders', caption: 'Rip rap delivery', tag: 'Aggregate' },
  { src: '/images/g-roller', alt: 'Roller compacting a new road base', caption: 'Road base compaction', tag: 'Road Work' },
  { src: '/images/g-dumpbody', alt: 'Close detail of a heavy dump body and tire', caption: 'Built for the load', tag: 'Equipment' },
  { src: '/images/g-autumn', alt: 'Dump truck on a highway with autumn trees behind', caption: 'Highway transport', tag: 'Fleet' },
  { src: '/images/g-sand', alt: 'Sand stockpiles and conveyor at a materials plant', caption: 'Sand stockpiles', tag: 'Material Loading' },
  { src: '/images/g-highway', alt: 'Aerial view of highway construction beside active traffic', caption: 'Highway corridor work', tag: 'Road Work' },
]

export const steps = [
  {
    number: '01',
    title: 'Tell Us What You Need',
    text: 'Describe your project, material and delivery requirements — online or with a call to dispatch.',
  },
  {
    number: '02',
    title: 'Receive Your Quote',
    text: 'Our team reviews your requirements and provides a quotation with the details spelled out.',
  },
  {
    number: '03',
    title: 'Schedule Your Haul',
    text: 'Coordinate the job details and delivery schedule, and we confirm the window before trucks roll.',
  },
]

/**
 * DEMONSTRATION TESTIMONIALS — not real customers or reviews.
 * Replace with genuine, permission-granted customer feedback before publishing.
 */
export const testimonials = [
  {
    quote:
      'We had three trucks on our pad prep for two weeks straight and never had to chase a load. Dispatch called before we had to.',
    role: 'Project Superintendent',
    org: 'Commercial General Contractor',
    location: 'Katy, TX',
  },
  {
    quote:
      'Straight answers on price and timing. The driver knew exactly where to drop the topsoil without tearing up the yard.',
    role: 'Owner',
    org: 'Residential Landscaping Company',
    location: 'Sugar Land, TX',
  },
  {
    quote:
      'Millings showed up when the paving crew needed them, not an hour after. That is the whole job for us.',
    role: 'Operations Manager',
    org: 'Paving & Site Contractor',
    location: 'Pasadena, TX',
  },
]

export const aboutFacts = [
  { label: 'Headquarters', value: 'Houston, Texas' },
  { label: 'Established', value: '[Year — add]', placeholder: true },
  { label: 'Primary region', value: 'Greater Houston' },
  { label: 'Customers', value: 'Contractors · Developers · Landscapers · Homeowners' },
]
