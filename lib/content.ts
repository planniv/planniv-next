import { renderSrc } from "./renders";

export const SITE = {
  name: "Planniv Interior",
  tagline: "Designing spaces that define experiences.",
  description:
    "Planniv Interior is a contemporary interior design studio offering residential and commercial interiors, modular kitchens, custom furniture, renovation, 3D visualisation and coordinated turnkey execution.",
};

export const TOUR_PATH = "/3d-interior-design-visualisation";
export const HERO_IMAGE = "/images/hero.jpg";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello PLANNIV Interior, I would like to discuss my interior or design requirements.";

/**
 * Shared WhatsApp deep-link builder.
 * Uses NEXT_PUBLIC_WHATSAPP_NUMBER (digits with country code) when configured,
 * otherwise opens WhatsApp compose with the pre-filled message.
 */
export function getWhatsAppHref(message = WHATSAPP_DEFAULT_MESSAGE) {
  const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Interiors", href: "/#services" },
  { label: "Designs", href: "/#projects" },
  { label: "3D CNC", href: `${TOUR_PATH}#gallery` },
  { label: "3D Tour", href: TOUR_PATH },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export type ServiceItem = {
  n: string;
  title: string;
  summary: string;
  text: string;
  deliverables: string[];
  image: string;
  enquiryType: string;
};

export const services: ServiceItem[] = [
  {
    n: "01",
    title: "Residential Interiors",
    summary: "Complete home interiors shaped around your daily routines.",
    text: "From apartments to independent homes, we plan every room as one connected experience — balancing natural light, comfortable movement, storage capacity, material warmth and long-term ease of maintenance.",
    deliverables: [
      "Room-by-room furniture & storage layout planning",
      "3D visualisations for approved design clarity",
      "Material, colour, lighting & hardware coordination",
      "Detail drawings prepared for site execution",
    ],
    image: "/images/services/residential.jpg",
    enquiryType: "Residential",
  },
  {
    n: "02",
    title: "Commercial Interiors",
    summary: "Thoughtful workplaces, lounges and hospitality spaces.",
    text: "We design offices, restaurants, studios and reception environments that feel welcoming for visitors while staying practical, durable and well-organised for daily staff operations.",
    deliverables: [
      "Customer flow, seating & circulation zoning",
      "Durable finish, acoustic & lighting planning",
      "Feature walls, reception & brand-aligned detailing",
      "Coordinated execution schedules with clear references",
    ],
    image: "/images/services/commercial.jpg",
    enquiryType: "Commercial",
  },
  {
    n: "03",
    title: "Modular Kitchens",
    summary: "Ergonomic kitchens with smart storage and calm finishes.",
    text: "A great kitchen works effortlessly every single day. We organise cooking, preparation and washing zones clearly, pairing easy-clean counters and backsplashes with well-planned tall units and corner storage.",
    deliverables: [
      "Work-triangle & appliance placement planning",
      "Cabinetry elevations & internal storage layout",
      "Countertop, backsplash & under-cabinet light pairing",
      "3D corner and full-wall kitchen views before build",
    ],
    image: "/images/services/kitchen.jpg",
    enquiryType: "Kitchen",
  },
  {
    n: "04",
    title: "Custom Furniture",
    summary: "Made-to-measure pieces proportioned to your exact walls.",
    text: "When ready-made furniture leaves awkward gaps or misses your style, bespoke joinery fills the space cleanly — wardrobes, beds, TV units, study desks, dining tables and fluted headboard walls designed together.",
    deliverables: [
      "Exact wall-to-wall sizing & ergonomic proportions",
      "Veneer, laminate, fluted panel & hardware selection",
      "Concealed wiring, soft-close & lighting integration",
      "Workshop-ready detailing for clean finishing",
    ],
    image: "/images/services/custom-furniture.jpg",
    enquiryType: "Furniture",
  },
  {
    n: "05",
    title: "Renovation & Transformation",
    summary: "Giving existing spaces a cohesive, updated identity.",
    text: "We help transform dated rooms and residences by keeping what structurally works while upgrading layouts, ceilings, lighting, wall panelling, storage and surface finishes for a calm contemporary feel.",
    deliverables: [
      "Review of existing layout, light & pain points",
      "Before-to-after design direction & 3D preview",
      "Targeted upgrades for walls, ceilings & storage",
      "Phased coordination to keep site changes clear",
    ],
    image: "/images/services/renovation.jpg",
    enquiryType: "Renovation",
  },
  {
    n: "06",
    title: "Turnkey Interiors",
    summary: "One connected team from first concept to final handover.",
    text: "For clients who prefer clarity over managing multiple disconnected vendors, turnkey execution brings planning, 3D approval, material sourcing, site supervision and final finishing under one roof.",
    deliverables: [
      "Single point of coordination across trades",
      "Approved 3D visuals guiding every site stage",
      "Material, lighting & finish quality checks",
      "Structured handover focused on final detailing",
    ],
    image: "/images/services/turnkey.jpg",
    enquiryType: "Residential",
  },
];

export type ProjectItem = {
  title: string;
  categoryLabel: string;
  image: string;
  overview: string;
  concept: string;
  materials: string;
  planning: string;
};

/** Sample concept entries shown with 3D design visualisations. Replace with verified project photography and details. */
export const projects: ProjectItem[] = [
  {
    title: "Contemporary Residence",
    categoryLabel: "Residential · 3D Concept",
    image: renderSrc("03"),
    overview: "A calm bedroom suite planned around soft daylight, generous sightlines and understated material contrasts.",
    concept: "Uses sheer full-height drapery and perimeter cove lighting to soften crisp architectural lines and marble floor reflections.",
    materials: "Concept preview featuring light marble flooring, matte neutral wall finishes, sheer textiles and warm indirect LED lighting.",
    planning: "Clear perimeter circulation with seating positioned beside natural light and uncluttered wall planes for restful proportions.",
  },
  {
    title: "Modern Luxury Apartment",
    categoryLabel: "Bedroom · 3D Concept",
    image: renderSrc("06"),
    overview: "A compact bedroom resolved with floor-to-ceiling verticality, warm oak tones and one calm focal headboard wall.",
    concept: "Pairs vertical fluted panelling with warm backlighting to create height, rhythm and hotel-like calm without overcrowding the room.",
    materials: "Concept preview showcasing fluted panelling, natural wood-grain laminates/veneers, subtle textured wall finish and backlit mirror detailing.",
    planning: "Integrates floating bedside ledges, a slim dressing nook and tall vertical storage along the adjacent wall to preserve floor space.",
  },
  {
    title: "Executive Lounge & Reception",
    categoryLabel: "Hospitality · 3D Concept",
    image: renderSrc("12"),
    overview: "A welcoming arrival and lounge environment built around arched timber openings, statement artwork and plush seating.",
    concept: "Combines warm architectural arches with dramatic contrast seating and layered overhead greenery to create an instant visual focal point.",
    materials: "Concept preview featuring curved timber cladding, warm edge-lit arches, upholstered fluted sofas and marble-toned flooring.",
    planning: "Separates reception desk operations from relaxed waiting zones while maintaining clear sightlines to adjoining rooms and stairs.",
  },
  {
    title: "Minimalist Modular Kitchen",
    categoryLabel: "Kitchen · 3D Concept",
    image: renderSrc("13"),
    overview: "A well-lit corner kitchen designed for clear visibility, generous overhead storage and crisp countertop contrast.",
    concept: "Uses glass-fronted illuminated wall units to keep everyday tableware visible while keeping the lower storage serene and streamlined.",
    materials: "Concept preview combining smooth matte cabinetry, warm stone backsplash tones, glass display fronts and under-cabinet task lighting.",
    planning: "Balances closed utility cabinets with easy-reach upper units and dedicated task illumination across the entire work surface.",
  },
  {
    title: "Bespoke Living Space",
    categoryLabel: "Living Room · 3D Concept",
    image: HERO_IMAGE,
    overview: "An evening living room composed around deep timber slats, recessed display niches and a sculpted curved sectional.",
    concept: "Warm grazing light highlights vertical slat texture against stone-toned walls, shifting the room into a calm, intimate lounge after dusk.",
    materials: "Concept preview pairing dark vertical timber slats, soft stone wall textures, brushed brass/bronze accents and boucle-style upholstery.",
    planning: "A low curved sofa anchors the conversation zone facing outward to the garden glass, keeping views open and walkways generous.",
  },
  {
    title: "Commercial Dining Studio",
    categoryLabel: "Commercial · 3D Concept",
    image: renderSrc("15"),
    overview: "A warm dining environment layered with hanging planters, pendant fixtures and backlit arched wall panelling.",
    concept: "Repeats rhythmic arched timber panels along the main wall to bring structure, warmth and intimate lighting to larger open seating.",
    materials: "Concept preview featuring fluted timber arches, veined marble wall panels, warm metallic pendants and durable upholstered seating.",
    planning: "Organises flexible two- and four-seater tables with comfortable aisle spacing and softened overhead visual weight.",
  },
];

export type StepItem = {
  n: string;
  title: string;
  text: string;
  detail: string;
};

export const steps: StepItem[] = [
  {
    n: "01",
    title: "Discover",
    text: "Understand your lifestyle, daily needs, site conditions and budget direction.",
    detail: "We listen first — noting how every room will be used, storage priorities, preferred aesthetics and practical constraints.",
  },
  {
    n: "02",
    title: "Conceptualise",
    text: "Develop the spatial layout, furniture zoning and overall creative direction.",
    detail: "2D plans map comfortable movement, storage walls and natural light before aesthetics are locked in.",
  },
  {
    n: "03",
    title: "Visualise",
    text: "Review photorealistic 3D views, materials, colours and layered lighting.",
    detail: "This is where you refine finishes and proportions on screen so changes remain simple and clear.",
  },
  {
    n: "04",
    title: "Execute",
    text: "Coordinate craftsmen, custom joinery and site progress from approved drawings.",
    detail: "Every carpenter, electrician and finisher works against the same agreed visual reference to reduce surprises.",
  },
  {
    n: "05",
    title: "Deliver",
    text: "Finish the subtle details, lighting checks and final handover walkthrough.",
    detail: "Edges, alignments, hardware and light warmth are checked carefully so the finished space feels effortless to live in.",
  },
];

export const materials = [
  { title: "Natural wood", note: "Warm grain, fluted detail and honest joinery that ages gracefully.", image: renderSrc("06"), pos: "50% 30%" },
  { title: "Stone and marble", note: "Subtle veining chosen slab by slab for flooring and feature walls.", image: renderSrc("05"), pos: "55% 45%" },
  { title: "Textured finishes", note: "Tactile plaster, relief waves and soft ridges that catch daylight.", image: renderSrc("02"), pos: "50% 35%" },
  { title: "Layered lighting", note: "Warm cove glow, focused task light and sculptural pendants.", image: renderSrc("04"), pos: "55% 5%" },
  { title: "Architectural panels", note: "Arched and ribbed wall features adding rhythm and depth.", image: renderSrc("11"), pos: "70% 40%" },
  { title: "Custom furniture details", note: "Clean edges, concealed lighting and balanced everyday proportions.", image: renderSrc("07"), pos: "45% 85%" },
];

export type WhyItem = {
  title: string;
  text: string;
};

export const why: WhyItem[] = [
  {
    title: "Thoughtful space planning",
    text: "Every corner, doorway and storage wall is mapped for comfortable everyday movement before finishes are picked.",
  },
  {
    title: "Design-led approach",
    text: "Each home or commercial space receives a cohesive aesthetic tailored to its light, architecture and users.",
  },
  {
    title: "Function meets beauty",
    text: "Surfaces, handles, lighting and storage are chosen to look calm while handling real daily wear effortlessly.",
  },
  {
    title: "Material-conscious selections",
    text: "We balance wood, stone, textures and lighting together so nothing feels cluttered, harsh or out of place.",
  },
  {
    title: "Clarity before execution",
    text: "Detailed 3D visualisations align everyone on layout, colours and mood before site work even starts.",
  },
  {
    title: "Coordinated detailing",
    text: "From ceiling coves to wardrobe handles, aligned execution keeps the final result faithful to the approved vision.",
  },
];

export const benefits = [
  { title: "Understand the layout", text: "See furniture, circulation and storage at true proportion, so a plan on paper becomes a room you can read at a glance." },
  { title: "Choose materials with confidence", text: "Compare stone, timber, fabric and paint colours together, in the light they will sit in, rather than imagining them from small samples." },
  { title: "Judge lighting and mood", text: "Cove lighting, spotlights and pendants are placed in the model, so you can see how a space feels in the evening as well as the day." },
  { title: "Change it while it is easy", text: "Moving a wall panel or swapping a finish in the model is simple. Doing it on site is not. Revisions happen before execution begins." },
  { title: "Align everyone", text: "Family members, partners and the execution team all review the same visual, which keeps expectations matched to the result." },
  { title: "Fewer surprises on site", text: "Clashes and awkward details are found on screen. Approved views give the team a clear reference to build against." },
];

export const workflow = [
  { n: "01", title: "Brief and measure", text: "We record your requirements and the exact dimensions of the space.", detail: "Room sizes, ceiling heights, windows, electrical points and daily routines are documented first." },
  { n: "02", title: "2D layout", text: "Furniture, storage and circulation are planned and agreed first.", detail: "Walkways, door swings and kitchen ergonomics are finalised before modelling begins." },
  { n: "03", title: "3D model", text: "The approved layout is built to scale as a three-dimensional model.", detail: "Proportions of beds, wardrobes, counters and panels reflect your actual room." },
  { n: "04", title: "Materials and light", text: "Finishes, colours and lighting are applied and rendered realistically.", detail: "Preview how warm LED coves, natural light and surface textures interact together." },
  { n: "05", title: "Review and refine", text: "You review the views, request changes, and approve before execution.", detail: "Final sign-off gives the site team a crystal-clear visual guide." },
];

export const faq = [
  { q: "What is 3D interior design visualisation?", a: "It is a realistic digital preview of a space, built from the plan, materials, furniture and lighting, so you can review the design before any work starts on site." },
  { q: "Will the finished space look exactly like the render?", a: "A render is a close representation of the approved design. Small differences can come from material batches, natural light and site conditions, which is why materials are confirmed alongside the 3D views." },
  { q: "Can I change colours and materials after seeing the 3D design?", a: "Yes. Reviewing the 3D design is the stage for changes. Adjusting a finish or layout in the model is far easier than changing it after execution begins." },
  { q: "Is 3D visualisation useful for kitchens and commercial spaces?", a: "Yes. Kitchens benefit from seeing storage and counter layouts, and restaurants and offices benefit from seeing circulation, seating and lighting before building." },
];

export const tourStops = [
  {
    room: "Entrance",
    view: "Timber-slatted foyer & main doorway",
    src: "/images/tour/01-entrance.jpg",
    line: "Welcome home. Warm vertical timber battens and recessed architectural lighting frame the main entrance.",
  },
  {
    room: "Living room",
    view: "Open-plan lounge, flooring & staircase",
    src: "/images/tour/02-living-room.jpg",
    line: "Inside, warm oak flooring, a floating timber staircase and layered ceiling lighting open up the living room.",
  },
  {
    room: "Dining & walls",
    view: "Stone-clad wall, slatted screen & ceiling track",
    src: "/images/tour/03-dining-flooring.jpg",
    line: "In the dining zone, stone-panelled walls, slatted timber dividers and recessed ceiling lighting tie the floor plan together.",
  },
  {
    room: "Modular kitchen",
    view: "Teak cabinetry, stone island & linear ceiling light",
    src: "/images/tour/04-modular-kitchen.jpg",
    line: "The modular kitchen pairs warm teak lower units with a stone waterfall island, cane-back seating and linear ceiling lighting.",
  },
  {
    room: "Master bedroom",
    view: "Walnut headboard, backlit wardrobe & pendant lights",
    src: "/images/tour/05-master-bedroom.jpg",
    line: "The master bedroom brings calm warmth with a walnut headboard wall, backlit smoked-glass wardrobes and pendant lamps.",
  },
  {
    room: "Kids bedroom",
    view: "Custom wood bed, study desk & storage",
    src: "/images/tour/06-kids-bedroom.jpg",
    line: "Designed to grow with them, the kids bedroom combines a custom timber bed, dedicated study desk and organised storage.",
  },
  {
    room: "Master bath",
    view: "Rich marble, backlit mirrors & wood vanity",
    src: "/images/tour/07-master-bathroom.jpg",
    line: "The master ensuite pairs warm veined marble walls with twin backlit LED mirrors and a floating timber vanity.",
  },
  {
    room: "Guest bath",
    view: "Italian marble, fluted vanity & oval mirror",
    src: "/images/tour/08-guest-bathroom.jpg",
    line: "Finally, the guest bathroom finishes the tour with fluted cabinetry, Italian marble surfaces and matte black fixtures.",
  },
];

export const TOUR_END_LINE = "Planniv Interior. Spaces with purpose.";
