import { renderSrc } from "./renders";

export const SITE = {
  name: "Planniv Interior",
  tagline: "Designing spaces that define experiences.",
  description:
    "Planniv Interior is a contemporary interior design studio for residential and commercial spaces, modular kitchens, custom furniture and turnkey execution.",
};

export const TOUR_PATH = "/3d-interior-design-visualisation";
export const HERO_IMAGE = "/images/hero.jpg";

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "3D Tour", href: TOUR_PATH },
  { label: "Contact", href: "/#contact" },
];

export const services = [
  { n: "01", title: "Residential Interiors", text: "Beautifully considered homes designed around everyday living.", image: renderSrc("02") },
  { n: "02", title: "Commercial Interiors", text: "Distinctive workplaces and commercial environments designed to inspire.", image: renderSrc("11") },
  { n: "03", title: "Modular Kitchens", text: "Functional kitchen environments with refined aesthetics and intelligent storage.", image: renderSrc("10") },
  { n: "04", title: "Custom Furniture", text: "Bespoke furniture created around the space, material and lifestyle.", image: renderSrc("07") },
  { n: "05", title: "Renovation & Transformation", text: "Reimagining existing spaces with thoughtful design and execution.", image: renderSrc("20") },
  { n: "06", title: "Turnkey Interiors", text: "Complete interior solutions, from concept and planning to final installation.", image: renderSrc("12") },
];

/** Sample entries shown with 3D visualisations. Replace with verified project details and photography. */
export const projects = [
  { title: "Contemporary Residence", image: renderSrc("03"), overview: "A home planned around light, long sightlines and quiet material contrasts." },
  { title: "Modern Luxury Apartment", image: renderSrc("06"), overview: "Compact floor area resolved through built-in storage and one dominant feature wall." },
  { title: "Executive Workspace", image: renderSrc("12"), overview: "A focused space with acoustic softness, layered lighting and clear circulation." },
  { title: "Minimalist Kitchen", image: renderSrc("13"), overview: "Handleless joinery, stone surfaces and concealed appliances." },
  { title: "Bespoke Living Space", image: HERO_IMAGE, overview: "A living room composed around timber slats, stone and warm layered light." },
  { title: "Commercial Studio", image: renderSrc("15"), overview: "A flexible hospitality space with durable finishes and a distinct entry moment." },
];

export const steps = [
  { n: "01", title: "Discover", text: "Understand the client’s lifestyle, requirements and vision." },
  { n: "02", title: "Conceptualise", text: "Develop the design direction, layout and creative concept." },
  { n: "03", title: "Visualise", text: "Present 2D layouts, 3D visualisations, materials and finishes." },
  { n: "04", title: "Execute", text: "Bring the approved design to life through coordinated execution." },
  { n: "05", title: "Deliver", text: "Complete the details and hand over a thoughtfully finished space." },
];

export const materials = [
  { title: "Natural wood", note: "Grain, warmth and honest joinery.", image: renderSrc("06"), pos: "50% 30%" },
  { title: "Stone and marble", note: "Veining chosen slab by slab.", image: renderSrc("05"), pos: "55% 45%" },
  { title: "Textured finishes", note: "Plaster, fluted surfaces, soft relief.", image: renderSrc("02"), pos: "50% 35%" },
  { title: "Lighting", note: "Layered, warm and deliberate.", image: renderSrc("04"), pos: "55% 5%" },
  { title: "Decorative wall panels", note: "Rhythm and depth on a single wall.", image: renderSrc("11"), pos: "70% 40%" },
  { title: "Custom furniture details", note: "Edges, hardware and proportion.", image: renderSrc("07"), pos: "45% 85%" },
];

export const why = [
  "Thoughtful space planning",
  "Design-led approach",
  "Functional and aesthetic balance",
  "Material-conscious selections",
  "Customised solutions",
  "Coordinated project execution",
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
  { n: "01", title: "Brief and measure", text: "We record your requirements and the exact dimensions of the space." },
  { n: "02", title: "2D layout", text: "Furniture, storage and circulation are planned and agreed first." },
  { n: "03", title: "3D model", text: "The approved layout is built to scale as a three-dimensional model." },
  { n: "04", title: "Materials and light", text: "Finishes, colours and lighting are applied and rendered realistically." },
  { n: "05", title: "Review and refine", text: "You review the views, request changes, and approve before execution." },
];

export const faq = [
  { q: "What is 3D interior design visualisation?", a: "It is a realistic digital preview of a space, built from the plan, materials, furniture and lighting, so you can review the design before any work starts on site." },
  { q: "Will the finished space look exactly like the render?", a: "A render is a close representation of the approved design. Small differences can come from material batches, natural light and site conditions, which is why materials are confirmed alongside the 3D views." },
  { q: "Can I change colours and materials after seeing the 3D design?", a: "Yes. Reviewing the 3D design is the stage for changes. Adjusting a finish or layout in the model is far easier than changing it after execution begins." },
  { q: "Is 3D visualisation useful for kitchens and commercial spaces?", a: "Yes. Kitchens benefit from seeing storage and counter layouts, and restaurants and offices benefit from seeing circulation, seating and lighting before building." },
];

export const tourStops = [
  { room: "Arrival", view: "Residence exterior at dusk", src: renderSrc("20"), line: "Welcome. A warm, layered exterior with timber soffits and carved jali screens." },
  { room: "Living room", view: "Warm evening lounge", src: HERO_IMAGE, line: "The living room: timber slats, soft lighting and a curved sectional sofa." },
  { room: "Master suite", view: "Wide view", src: renderSrc("02"), line: "The master suite opens with a sculpted wall and glass-fronted wardrobes." },
  { room: "Master suite", view: "Window side", src: renderSrc("03"), line: "Sheer curtains, cove lighting and marble flooring bring light into the suite." },
  { room: "Master suite", view: "Wardrobe wall", src: renderSrc("04"), line: "Backlit wardrobes keep everything visible, organised and beautifully lit." },
  { room: "Master suite", view: "Media wall", src: renderSrc("05"), line: "A book-matched marble media wall anchors the room." },
  { room: "Bedroom", view: "Timber and fluted panels", src: renderSrc("06"), line: "In this bedroom, fluted panels and oak create a calm, warm backdrop." },
  { room: "Bedroom", view: "Dressing and wardrobe", src: renderSrc("07"), line: "A lit dressing mirror sits beside floor-to-ceiling wardrobes." },
  { room: "Bedroom", view: "Wardrobe elevation", src: renderSrc("09"), line: "Clean wardrobe fronts with slim handles keep the lines quiet." },
  { room: "Child’s room", view: "Bedroom with study nook", src: renderSrc("01"), line: "The child’s room combines a study nook, built-in storage and a soft upholstered headboard." },
  { room: "Kitchen", view: "Modular kitchen", src: renderSrc("10"), line: "The modular kitchen pairs blue cabinetry with dark granite and warm backsplash lighting." },
  { room: "Kitchen", view: "Corner view", src: renderSrc("13"), line: "Glass-fronted units and under-cabinet lights make storage easy to see and reach." },
];

export const TOUR_END_LINE = "Planniv Interior. Spaces with purpose.";
