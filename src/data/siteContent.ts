export type ServiceCategory = 'all' | 'exterior-roof' | 'grounds-parks' | 'drainage-sanitation';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  description: string;
  highlights: string[];
  visualType: 'photo';
  imageSrc: string;
  imageAlt: string;
  iconName:
    | 'Home'
    | 'Droplets'
    | 'Waves'
    | 'Flower2'
    | 'Sparkles'
    | 'Trees'
    | 'Trash2'
    | 'Scissors'
    | 'Wind'
    | 'Wrench'
    | 'ShieldCheck';
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'School Cleaning'
    | 'Roof & Gutter Maintenance'
    | 'Garden Maintenance'
    | 'Grounds Management'
    | 'Drain Cleaning'
    | 'General Cleaning';
  imageSrc: string;
  imageAlt: string;
  caption: string;
  aspectClass: string;
}

export const COMPANY_INFO = {
  legalName: 'INHLANZEKO PROFESSIONAL SERVICES (PTY) LTD',
  shortName: 'INHLANZEKO',
  registrationNumber: '2026/917277/07',
  tagline: 'Keeping Schools Safe.',
  heroHeadline: 'KEEPING SCHOOLS SAFE. KEEPING COMMUNITIES CLEAN.',
  heroSupport:
    'Professional cleaning, grounds maintenance and facility services you can depend on. We help create cleaner, safer and healthier environments for schools, businesses and communities.',
  aboutStatement:
    'Protecting Schools, Gardens, Parks, Clinics, Halls, Hospitals, Offices and Communities Where We Are Called to Serve.',
  location: 'Umzinto, KwaZulu-Natal, South Africa',
  municipality: 'Umdoni Local Municipality, South Coast KZN',
  coverage: 'Nationwide Service Coverage Across South Africa',
} as const;

export const DEMO_CONFIG = {
  agencyName: 'KZN Web Concept Studio',
  designerEmailPlaceholder: 'webdesigner-enquiries@[configured-on-launch].co.za',
  designerPhonePlaceholder: '066 484 6986',
  designerWhatsappNumber: '0664846986',
  whatsappNumberDigits: null as string | null,
  whatsappPlaceholder: '071 ••• •••• (Awaiting Full Client Number)',
  phonePlaceholder: '071 ••• •••• / 068 ••• •••• (Awaiting Full Numbers)',
  emailPlaceholder: 'i•••••@[domain-pending] (Awaiting Client Email)',
  googleBusinessPlaceholder: 'Google Business Profile (Ready to Link on Activation)',
} as const;

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (11)' },
  { id: 'exterior-roof', label: 'Exterior & Building Care' },
  { id: 'grounds-parks', label: 'Grounds & Gardens' },
  { id: 'drainage-sanitation', label: 'Water, Drainage & Hygiene' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'roof-gutter-cleaning',
    number: '01',
    title: 'Roof & Gutter Cleaning',
    category: 'exterior-roof',
    categoryLabel: 'Exterior & Building Care',
    description:
      'Safe removal of leaves, silt, and stormwater blockages from school and institutional roof gutters and downpipes to help prevent damp, fascia damage, and rainwater overflow.',
    highlights: ['Safety-equipped roof access', 'Downpipe & valley clearing', 'School block protection'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/hero_school_gutter_crew_1796308648370.jpg',
    imageAlt:
      'Three Black South African maintenance workers in royal blue overalls and white safety helmets cleaning leaves and debris from a South African school roof gutter',
    iconName: 'Home',
  },
  {
    id: 'jojo-tank-cleaning',
    number: '02',
    title: 'JoJo Tank Cleaning',
    category: 'drainage-sanitation',
    categoryLabel: 'Water, Drainage & Hygiene',
    description:
      'Thorough internal scrubbing, sediment flushing, and exterior maintenance for school and facility JoJo rainwater storage tanks to support cleaner stored water.',
    highlights: ['Sediment & sludge removal', 'Inlet screen inspection', 'Hygienic tank washdown'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_jojo_tank_cleaning_1796308650369.jpg',
    imageAlt:
      'Black South African maintenance technician inspecting and cleaning a green JoJo rainwater storage tank beside a school block',
    iconName: 'Droplets',
  },
  {
    id: 'sewage-drain-cleaning',
    number: '03',
    title: 'Sewage Drain Cleaning',
    category: 'drainage-sanitation',
    categoryLabel: 'Water, Drainage & Hygiene',
    description:
      'Structured clearing and sanitation of outdoor institutional drainage channels, inspection traps, and foul-water lines using protective gear and dedicated equipment.',
    highlights: ['PPE-compliant crews', 'Channel & trap clearing', 'Odour & overflow control'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_drain_maintenance_1796308650014.jpg',
    imageAlt:
      'Two Black South African maintenance workers in protective vests and gloves clearing an outdoor institutional drainage channel',
    iconName: 'Waves',
  },
  {
    id: 'garden-flower-planting',
    number: '04',
    title: 'Garden & Flower Planting',
    category: 'grounds-parks',
    categoryLabel: 'Grounds & Gardens',
    description:
      'Seasonal planting, bed preparation, mulching, and ongoing horticultural care using hardy South African flora to keep school entrances, clinics, and offices welcoming.',
    highlights: ['Soil prep & mulching', 'Indigenous border planting', 'Neat perimeter edging'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_garden_landscaping_1796308652104.jpg',
    imageAlt:
      'Two Black South African groundskeepers planting colourful flowers and trimming garden beds along a school stone pathway',
    iconName: 'Flower2',
  },
  {
    id: 'window-cleaning',
    number: '05',
    title: 'Window Cleaning',
    category: 'exterior-roof',
    categoryLabel: 'Exterior & Building Care',
    description:
      'Streak-free interior and exterior glass, frame, and sill cleaning for classrooms, clinics, municipal offices, and commercial facades.',
    highlights: ['Telescopic pole reach', 'Frame & sill detailing', 'Classroom & office glass'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_window_cleaning_1796308652028.jpg',
    imageAlt:
      'Black South African facilities cleaner using a telescopic squeegee on exterior glass windows of a clinic and office building',
    iconName: 'Sparkles',
  },
  {
    id: 'tree-cutting',
    number: '06',
    title: 'Tree Cutting',
    category: 'grounds-parks',
    categoryLabel: 'Grounds & Gardens',
    description:
      'Controlled pruning, overhanging branch reduction, and safe tree felling around roofs, walkways, perimeter fences, and power corridors.',
    highlights: ['Overhang clearance', 'Deadwood removal', 'Green waste bundling'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_tree_cutting_1796312425239.jpg',
    imageAlt:
      'Two Black South African grounds maintenance workers in royal blue overalls and white safety helmets pruning overhanging tree branches beside a red-brick South African school',
    iconName: 'Trees',
  },
  {
    id: 'litter-cleanup',
    number: '07',
    title: 'Litter Cleanup',
    category: 'grounds-parks',
    categoryLabel: 'Grounds & Gardens',
    description:
      'Systematic litter picking, courtyard sweeping, and waste-area tidying for school playgrounds, public parks, halls, and commercial precincts.',
    highlights: ['Playground & fence lines', 'Sorted waste collection', 'Scheduled campus sweeps'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_litter_cleanup_1796312425234.jpg',
    imageAlt:
      'Two Black South African cleaning crew members in royal blue uniforms and high-visibility vests collecting litter along a paved South African school courtyard',
    iconName: 'Trash2',
  },
  {
    id: 'grass-cutting',
    number: '08',
    title: 'Grass Cutting',
    category: 'grounds-parks',
    categoryLabel: 'Grounds & Gardens',
    description:
      'Reliable mowing, brush-cutting, and edge trimming for school sports fields, road verges, public grounds, and institutional lawns.',
    highlights: ['Sports fields & verges', 'Brush-cutter bank clearing', 'Clean clippings removal'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_grass_cutting_1796312426920.jpg',
    imageAlt:
      'Black South African grounds worker in royal blue overalls, protective face shield, and high-visibility vest trimming grass along a South African school sports field',
    iconName: 'Scissors',
  },
  {
    id: 'raking-parks-grounds',
    number: '09',
    title: 'Raking Parks & Grounds',
    category: 'grounds-parks',
    categoryLabel: 'Grounds & Gardens',
    description:
      'Seasonal leaf raking, organic debris gathering, and pathway clearance to keep recreational parks, courtyards, and school quads tidy and slip-free.',
    highlights: ['Leaf & storm debris clearing', 'Pathway & quad tidying', 'Play area upkeep'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_raking_grounds_1796312426380.jpg',
    imageAlt:
      'Two Black South African groundskeepers in royal blue uniforms and sun hats raking fallen leaves along a stone walkway at a South African school and park',
    iconName: 'Wind',
  },
  {
    id: 'blocked-drain-cleaning',
    number: '10',
    title: 'Blocked Drain Cleaning',
    category: 'drainage-sanitation',
    categoryLabel: 'Water, Drainage & Hygiene',
    description:
      'Targeted clearing of clogged gulley traps, stormwater grates, and institutional pipe runs to restore reliable drainage before heavy rains.',
    highlights: ['Gulley & grate unblocking', 'Root & silt extraction', 'Flow verification'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_blocked_drain_1796312426463.jpg',
    imageAlt:
      'Black South African drainage technician in royal blue overalls, hard hat, and heavy rubber gloves clearing a blocked stormwater gulley drain in a brick courtyard',
    iconName: 'Wrench',
  },
  {
    id: 'toilet-cleaning',
    number: '11',
    title: 'Toilet Cleaning',
    category: 'drainage-sanitation',
    categoryLabel: 'Water, Drainage & Hygiene',
    description:
      'Deep sanitisation and routine hygienic upkeep of school ablution blocks, clinic restrooms, community halls, and workplace washrooms.',
    highlights: ['Disinfection & descaling', 'High-touch fixture care', 'School ablution hygiene'],
    visualType: 'photo',
    imageSrc: '/src/assets/images/service_toilet_cleaning_1796312426955.jpg',
    imageAlt:
      'Black South African female cleaning professional in royal blue work uniform and protective gloves sanitising tiled school ablution basins and mirrors',
    iconName: 'ShieldCheck',
  },
];

export const TRUST_HIGHLIGHTS = [
  {
    label: 'School-Focused Care',
    detail: 'Dedicated to safer, cleaner classrooms, roofs, ablutions, and playgrounds.',
  },
  {
    label: 'Registered SA Company',
    detail: 'INHLANZEKO PROFESSIONAL SERVICES (PTY) LTD · Reg. 2026/917277/07.',
  },
  {
    label: 'Umzinto Base, KZN',
    detail: 'Rooted on the KwaZulu-Natal South Coast with responsive local coordination.',
  },
  {
    label: 'Nationwide Enquiries',
    detail: 'Structured to support institutions, facilities, and projects across South Africa.',
  },
] as const;

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Commitment to Cleanliness',
    description:
      'Every classroom corridor, washroom, water tank, and outdoor courtyard is treated with thorough attention to hygiene and presentation.',
    iconName: 'Sparkles' as const,
  },
  {
    number: '02',
    title: 'Safety-Conscious Service',
    description:
      'Crews operate with practical protective equipment—hard hats, gloves, safety boots, and structured site awareness—especially around schools.',
    iconName: 'HardHat' as const,
  },
  {
    number: '03',
    title: 'Professional Workmanship',
    description:
      'Disciplined, uniformed teams who respect institutional schedules, property boundaries, and neat handovers on every site.',
    iconName: 'Award' as const,
  },
  {
    number: '04',
    title: 'Diverse Maintenance Solutions',
    description:
      'Eleven coordinated cleaning, groundskeeping, roof gutter, JoJo tank, and drainage services delivered under one reliable partner.',
    iconName: 'Layers' as const,
  },
  {
    number: '05',
    title: 'Community-Focused Service',
    description:
      'Driven by a clear mission to protect schools, gardens, parks, clinics, halls, hospitals, offices, and surrounding communities.',
    iconName: 'HeartHandshake' as const,
  },
  {
    number: '06',
    title: 'Nationwide Service Ambition',
    description:
      'Headquartered in Umzinto, KwaZulu-Natal, and ready to discuss institutional and commercial maintenance enquiries nationwide.',
    iconName: 'MapPin' as const,
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Roof & Gutter Maintenance',
  'School Cleaning',
  'Drain Cleaning',
  'Garden Maintenance',
  'Grounds Management',
  'General Cleaning',
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-roof-gutters',
    title: 'School Roof & Gutter Debris Removal',
    category: 'Roof & Gutter Maintenance',
    imageSrc: '/src/assets/images/hero_school_gutter_crew_1796308648370.jpg',
    imageAlt:
      'Three Black South African tradespeople in blue overalls and white safety helmets cleaning gutters on a South African school roof',
    caption:
      'Demonstration concept imagery: three-person crew clearing accumulated leaves and debris along a school roof gutter line.',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
  },
  {
    id: 'gal-school-corridor',
    title: 'School & Institutional Corridor Care',
    category: 'School Cleaning',
    imageSrc: '/src/assets/images/about_school_care_team_1796308650213.jpg',
    imageAlt:
      'Two Black South African cleaning professionals in navy uniforms along a spotless brick South African school walkway',
    caption:
      'Demonstration concept imagery: uniformed facilities team maintaining clean walkways and shared school areas.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-jojo-tank',
    title: 'Rainwater JoJo Tank Sanitation',
    category: 'General Cleaning',
    imageSrc: '/src/assets/images/service_jojo_tank_cleaning_1796308650369.jpg',
    imageAlt:
      'Black South African technician inspecting and cleaning a green JoJo rainwater tank at a KZN school',
    caption:
      'Demonstration concept imagery: periodic inspection and hygienic cleaning of campus JoJo rainwater harvesting tanks.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-drain-channel',
    title: 'Stormwater & Courtyard Drain Clearing',
    category: 'Drain Cleaning',
    imageSrc: '/src/assets/images/service_drain_maintenance_1796308650014.jpg',
    imageAlt:
      'Two Black South African maintenance workers in high-visibility vests clearing a paved institutional drainage channel',
    caption:
      'Demonstration concept imagery: clearing leaves and sediment from concrete drainage channels to prevent yard flooding.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-garden-beds',
    title: 'Indigenous Garden & Flowerbed Care',
    category: 'Garden Maintenance',
    imageSrc: '/src/assets/images/service_garden_landscaping_1796308652104.jpg',
    imageAlt:
      'Black South African groundskeepers tending flowering beds and hedges along a school walkway',
    caption:
      'Demonstration concept imagery: planting indigenous flowers and trimming walkways for welcoming campus grounds.',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-window-glass',
    title: 'Commercial & Clinic Window Cleaning',
    category: 'Grounds Management',
    imageSrc: '/src/assets/images/service_window_cleaning_1796308652028.jpg',
    imageAlt:
      'Black South African cleaning specialist using a telescopic squeegee on a South African clinic and office building',
    caption:
      'Demonstration concept imagery: exterior glass and entrance facade care for clinics, offices, and institutional buildings.',
    aspectClass: 'md:col-span-2 aspect-[16/9]',
  },
];

export const SA_PROVINCES = [
  { name: 'KwaZulu-Natal', role: 'Home Base · Umzinto', isHome: true },
  { name: 'Gauteng', role: 'Nationwide Enquiries', isHome: false },
  { name: 'Eastern Cape', role: 'Nationwide Enquiries', isHome: false },
  { name: 'Western Cape', role: 'Nationwide Enquiries', isHome: false },
  { name: 'Mpumalanga', role: 'Nationwide Enquiries', isHome: false },
  { name: 'Limpopo', role: 'Nationwide Enquiries', isHome: false },
  { name: 'Free State', role: 'Nationwide Enquiries', isHome: false },
  { name: 'North West', role: 'Nationwide Enquiries', isHome: false },
  { name: 'Northern Cape', role: 'Nationwide Enquiries', isHome: false },
] as const;
