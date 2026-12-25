export type Category = "bed" | "kit" | "com" | "ext";

export type Render = {
  id: string;
  cat: Category;
  title: string;
  alt: string;
  w: number;
  h: number;
};

export const renderSrc = (id: string) => `/images/render-${id}.jpg`;

/** 3D design visualisations. Replace the files in /public/images to change them. */
export const renders: Render[] = [
  { id: "02", cat: "bed", title: "Master suite, wide view", alt: "3D render of a master bedroom suite with a sculpted wave wall panel, glass-fronted wardrobes and marble flooring", w: 1300, h: 731 },
  { id: "04", cat: "bed", title: "Master suite, wardrobe wall", alt: "3D visualisation of a bedroom with backlit glass wardrobes and a textured feature wall", w: 1300, h: 731 },
  { id: "03", cat: "bed", title: "Master suite, window side", alt: "3D interior render of a bedroom with cove lighting, sheer curtains and a marble floor", w: 1300, h: 1177 },
  { id: "05", cat: "bed", title: "Master suite, media wall", alt: "3D design of a bedroom media wall in book-matched marble with panelled side walls", w: 1300, h: 879 },
  { id: "06", cat: "bed", title: "Bedroom in wood and fluted panels", alt: "3D render of a bedroom with a fluted headboard wall, oak panelling and a lit dressing mirror", w: 1268, h: 1241 },
  { id: "07", cat: "bed", title: "Bedroom, dressing and wardrobe side", alt: "3D visualisation of a bedroom with oak panels, a lit dressing mirror and floor-to-ceiling wardrobes", w: 1269, h: 1240 },
  { id: "09", cat: "bed", title: "Bedroom wardrobe elevation", alt: "3D render of tall white wardrobes with slim dark handles beside a mirrored dressing nook", w: 1300, h: 884 },
  { id: "01", cat: "bed", title: "Child’s bedroom with study nook", alt: "3D design of a child’s bedroom with an upholstered headboard, built-in wardrobes and a study desk", w: 1300, h: 833 },
  { id: "10", cat: "kit", title: "U-shaped modular kitchen", alt: "3D render of a modular kitchen in blue and white with a dark granite counter and travertine backsplash", w: 1215, h: 1295 },
  { id: "13", cat: "kit", title: "Kitchen, corner view", alt: "3D visualisation of kitchen wall units with glass-fronted lit cabinets and under-cabinet lighting", w: 1300, h: 1044 },
  { id: "11", cat: "com", title: "Restaurant with arched panels", alt: "3D render of a restaurant interior with backlit arched timber panels and marble walls", w: 1300, h: 730 },
  { id: "15", cat: "com", title: "Restaurant, planter and pendant view", alt: "3D design of a restaurant with hanging planters, pendant lights and arched wall panels", w: 1300, h: 731 },
  { id: "16", cat: "com", title: "Restaurant, feature wall", alt: "3D visualisation of a dining hall with a marble feature wall and warm layered lighting", w: 1300, h: 731 },
  { id: "12", cat: "com", title: "Lounge and reception area", alt: "3D render of a lounge with a painted mural, teal curtain-fold sofas and arched timber openings", w: 1300, h: 731 },
  { id: "17", cat: "com", title: "Private dining room", alt: "3D design of a private dining room with mirrored panels and a floral feature wall", w: 1300, h: 731 },
  { id: "18", cat: "com", title: "Private dining, overhead view", alt: "3D visualisation of a private dining room seen from above, showing furniture layout", w: 1300, h: 731 },
  { id: "19", cat: "com", title: "Private dining, side view", alt: "3D render of a long dining table in a panelled room with mirrors and wall lights", w: 1300, h: 731 },
  { id: "20", cat: "ext", title: "Residence exterior at dusk", alt: "3D render of a two-storey residence exterior with timber soffits, jali screens and wall lighting", w: 1300, h: 902 },
];

export const categories: { key: "all" | Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "bed", label: "Bedrooms" },
  { key: "kit", label: "Kitchens" },
  { key: "com", label: "Restaurants & lounges" },
  { key: "ext", label: "Exteriors" },
];
