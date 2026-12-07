export interface CollectionItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  categoryTag: string;
  craftNote: string;
  leadTime: string;
  description: string;
  image: string;
  imagePosition?: string;
  details: string[];
}

export interface SignaturePiece {
  id: string;
  code: string;
  title: string;
  category: string;
  fabric: string;
  craftHours: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'tall';
  offsetClass: string;
  imagePosition?: string;
}

export interface CraftStage {
  roman: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  detailMetric: string;
  image: string;
  imagePosition?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  client: string;
  occasion: string;
  city: string;
  creation: string;
}

export const COLLECTIONS_LIST: CollectionItem[] = [
  {
    id: 'bridal-blouses',
    index: '01',
    title: 'Bridal Blouses',
    subtitle: 'Heirloom Muhurtham Silhouettes',
    categoryTag: 'Bridal Couture',
    craftNote: '180–240 Artisan Hours',
    leadTime: '4–6 Weeks',
    description:
      'Regal bridal blouses tailored to your exact posture—featuring sculpted elbow sleeves, raised 3D nakshi temple motifs, antique kasab zardosi, and hand-strung freshwater pearl edging.',
    image: './images/hero-maggam-blouse.jpg',
    imagePosition: 'object-center',
    details: [
      'Custom 19-point couture tailoring & zero-sag shoulder engineering',
      'Pure mulberry raw silk & breathable cotton-mul double lining',
      'Hand-dyed resham threads matched 1:1 to your Kanchipuram saree',
    ],
  },
  {
    id: 'maggam-work-blouses',
    index: '02',
    title: 'Maggam Work Blouses',
    subtitle: 'Sculptural Zardosi & Nakshi',
    categoryTag: 'Signature Embroidery',
    craftNote: '40,000+ Hand Stitches',
    leadTime: '3–5 Weeks',
    description:
      'Traditional South Indian Maggam embroidery worked taut on teakwood adda frames—blending antique bullion coils, peacock medallions, and micro cut-dana brilliance.',
    image: './images/bridal-peacock-blouse.jpg',
    imagePosition: 'object-[center_34%]',
    details: [
      'Iconic 3D temple peacock, lotus vine, and bridal story motifs',
      'Tarnish-resistant antique champagne-gold kasab & dabka work',
      'Bespoke hand-knotted silk and pearl tassel latkans',
    ],
  },
  {
    id: 'aari-work',
    index: '03',
    title: 'Aari Work',
    subtitle: 'Delicate Hook-Stitched Grace',
    categoryTag: 'Fine Needlework',
    craftNote: '0.5mm Brass Aari Precision',
    leadTime: '2–4 Weeks',
    description:
      'Feather-light interlocking chain-stitch Aari artistry ideal for intimate festivities, pelli kuthuru ceremonies, and all-day celebration wear without excess weight.',
    image: './images/macro-embroidery.jpg',
    imagePosition: 'object-center',
    details: [
      'Fluid floral creepers, French knots, and delicate seed-pearl clusters',
      'Snag-proof back-locked chain stitching for lifelong durability',
      'Available across raw silk, silk cotton, organza, and tissue weaves',
    ],
  },
  {
    id: 'designer-sarees',
    index: '04',
    title: 'Designer Sarees',
    subtitle: 'Scalloped Borders & Embroidered Pallus',
    categoryTag: 'Couture Drapes',
    craftNote: '6.5 Yards Continuous Flow',
    leadTime: '4–6 Weeks',
    description:
      'Handloom Kanchipuram, Gadwal, and pure tissue silk sarees elevated with scalloped cutwork Maggam borders, corner pallu sprays, and hand-twisted silk kuchu tassels.',
    image: './images/saree-drape-editorial.jpg',
    imagePosition: 'object-center',
    details: [
      'Weight-calibrated border embroidery for effortless pleating',
      'Bespoke saree-to-blouse motif continuity across pallu & sleeves',
      'Heirloom tissue, Kanchipuram silk, and pure organza bases',
    ],
  },
  {
    id: 'traditional-collections',
    index: '05',
    title: 'Traditional Collections',
    subtitle: 'Timeless Heritage Motifs',
    categoryTag: 'Heritage Archive',
    craftNote: 'Generational Karigar Craft',
    leadTime: '3–4 Weeks',
    description:
      'Rooted in Telugu and South Indian bridal temple heritage—classic kasu mala necklines, mango paisley sleeves, and antique gold zari borders designed to be passed down.',
    image: './images/artisan-maggam-frame.jpg',
    imagePosition: 'object-center',
    details: [
      'Authentic temple gopuram, Annapakshi, and mango-paisley archives',
      'Natural daylight color calibration for wedding lamp radiance',
      'Weekly progress previews directly from our master adda studio',
    ],
  },
  {
    id: 'contemporary-designs',
    index: '06',
    title: 'Contemporary Designs',
    subtitle: 'Modern Minimalist Couture',
    categoryTag: 'Quiet Luxury',
    craftNote: 'Tonal Champagne & Ivory',
    leadTime: '2–3 Weeks',
    description:
      'Architectural necklines, tonal champagne-on-ivory Aari cutwork, sheer organza sleeves, and understated pearl scattering tailored for modern receptions and cocktails.',
    image: './images/contemporary-aari-editorial.jpg',
    imagePosition: 'object-center',
    details: [
      'Clean sweetheart, corset-inspired, and sheer boat-neck cuts',
      'Monochrome champagne gold, warm ivory, and muted pearl palettes',
      'Featherweight drape crafted for effortless evening movement',
    ],
  },
];

export const SIGNATURE_PIECES: SignaturePiece[] = [
  {
    id: 'sig-01',
    code: 'NO. 01',
    title: 'Rajwada Maroon Bridal Jacket',
    category: 'Bridal Blouse',
    fabric: 'Pure Mulberry Raw Silk · Antique Zardosi',
    craftHours: '210 Hours',
    image: './images/bridal-couture-portrait.jpg',
    aspect: 'portrait',
    offsetClass: 'lg:mt-0',
    imagePosition: 'object-[center_28%]',
  },
  {
    id: 'sig-02',
    code: 'NO. 02',
    title: 'Surya Scalloped Kanchipuram Drape',
    category: 'Designer Saree',
    fabric: 'Handloom Silk · Cutwork Zari Border',
    craftHours: '195 Hours',
    image: './images/saree-drape-editorial.jpg',
    aspect: 'landscape',
    offsetClass: 'lg:mt-14',
    imagePosition: 'object-center',
  },
  {
    id: 'sig-03',
    code: 'NO. 03',
    title: 'Mayura Temple-Back Maggam Blouse',
    category: 'Maggam Couture',
    fabric: 'Tussar-Mulberry Silk · 3D Nakshi Peacock',
    craftHours: '170 Hours',
    image: './images/bridal-peacock-blouse.jpg',
    aspect: 'tall',
    offsetClass: 'lg:-mt-6',
    imagePosition: 'object-[center_34%]',
  },
  {
    id: 'sig-04',
    code: 'NO. 04',
    title: 'Chandrika Champagne Organza Saree',
    category: 'Contemporary Aari',
    fabric: 'Pure Tissue Organza · Tonal Pearl Aari',
    craftHours: '130 Hours',
    image: './images/contemporary-aari-editorial.jpg',
    aspect: 'landscape',
    offsetClass: 'lg:mt-10',
    imagePosition: 'object-center',
  },
  {
    id: 'sig-05',
    code: 'NO. 05',
    title: 'Padmavati Crimson Muhurtham Blouse',
    category: 'Bridal Archive',
    fabric: 'Raw Silk · Emerald Kundan & Seed Pearls',
    craftHours: '185 Hours',
    image: './images/hero-maggam-blouse.jpg',
    aspect: 'landscape',
    offsetClass: 'lg:mt-4',
    imagePosition: 'object-center',
  },
];

export const CRAFT_STAGES: CraftStage[] = [
  {
    roman: 'I',
    step: '01 / 04',
    title: 'Bespoke Silhouette & Hand Sketch',
    subtitle: 'Tailored to Your Saree & Posture',
    description:
      'Every commission begins with an intimate consultation—studying your saree weave, jewellery neckline, and personal grace to hand-draft a one-of-one paper motif before a single thread is drawn.',
    detailMetric: '19-Point Posture Fit',
    image: './images/craft-anatomy-flatlay.jpg',
    imagePosition: 'object-center',
  },
  {
    roman: 'II',
    step: '02 / 04',
    title: 'Tensioned on the Teakwood Adda',
    subtitle: 'Traditional Hand-Frame Mastery',
    description:
      'Pure silk is hand-stitched taut across our atelier’s seasoned teakwood Maggam cot. This calibrated tension ensures heavy zardosi motifs sit crisp, flat, and weightless against the skin.',
    detailMetric: 'Zero-Pucker Silk Tension',
    image: './images/artisan-maggam-frame.jpg',
    imagePosition: 'object-center',
  },
  {
    roman: 'III',
    step: '03 / 04',
    title: 'Microscopic Zardosi & Aari Detailing',
    subtitle: 'Layer Upon Layer of Heirloom Relief',
    description:
      'Master karigars weave antique gold kasab coils, French knots, Japanese glass cut-dana, and individually knotted freshwater seed pearls—taking 140 to 240 unhurried hours per bridal piece.',
    detailMetric: '45,000+ Hand Stitches',
    image: './images/macro-embroidery.jpg',
    imagePosition: 'object-center',
  },
  {
    roman: 'IV',
    step: '04 / 04',
    title: 'Couture Tailoring & Heirloom Finish',
    subtitle: 'Breathable Comfort for 14-Hour Celebrations',
    description:
      'Once lifted from the frame, each garment is lined in soft pure cotton-mul silk, finished with concealed seam bindings and handcrafted tassel latkans, and presented in a cedar-lined keepsake box.',
    detailMetric: '100% Pure Silk & Lining',
    image: './images/bridal-couture-portrait.jpg',
    imagePosition: 'object-[center_30%]',
  },
];

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'When I tried on my Muhurtham bridal blouse for the first time, I was speechless. The antique champagne gold matched my grandmother’s Kanchipuram saree seamlessly, and the fit stayed effortless through fourteen hours of rituals.',
    client: 'Meghana Reddy',
    occasion: 'Muhurtham Bride',
    city: 'Hyderabad',
    creation: 'Custom Deep Maroon Zardosi Bridal Blouse',
  },
  {
    id: 't2',
    quote:
      'Ordering from London for my sister’s wedding felt effortless. Their video fitting, weekly progress photos directly from the wooden Maggam frame, and the sculptural peacock back exceeded every luxury boutique I visited.',
    client: 'Shravya & Anirudh',
    occasion: 'Destination Wedding',
    city: 'London · Vijayawada',
    creation: 'Bridal Blouse & Scalloped Organza Saree Set',
  },
  {
    id: 't3',
    quote:
      'What sets Emporium apart is restraint and taste. Nothing feels loud or heavy—every French knot, tiny seed pearl, and silk shade feels like wearable museum art.',
    client: 'Dr. Kavya Rao',
    occasion: 'Reception Couture',
    city: 'Bengaluru',
    creation: 'Contemporary Ivory & Champagne Aari Ensemble',
  },
];

export const PREFERRED_DESIGN_OPTIONS = [
  'Bridal Maggam Blouse',
  'Designer Maggam Work Blouse',
  'Delicate Aari Work Blouse',
  'Designer Saree & Border Maggam',
  'Complete Bridal Saree & Blouse Trousseau',
  'Contemporary Reception Couture',
];

