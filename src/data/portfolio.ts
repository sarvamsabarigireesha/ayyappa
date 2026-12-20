import type { WeddingCategory, WeddingStory } from '../types';

export const PORTFOLIO_CATEGORIES: WeddingCategory[] = [
  'All',
  'Luxury Weddings',
  'Destination',
  'Intimate',
  'Pre-Wedding',
];

export const WEDDING_STORIES: WeddingStory[] = [
  {
    id: 'claire-matteo-como',
    couple: 'Claire & Matteo',
    location: 'Lake Como, Italy',
    venue: 'Villa Balbianello',
    date: 'September 2026',
    category: 'Luxury Weddings',
    coverImage:
      'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1400&q=85',
    aspect: 'tall',
    excerpt:
      'Three luminous days along the western shore of Lake Como, moving from a classical stone pavilion ceremony into a linen-draped dinner surrounded by garden florals.',
    credits: {
      planner: 'Bianco Bouquet Milano',
      florals: 'Studio Tulipano',
      attire: 'Danielle Frankel & Brioni',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1600&q=85',
        alt: 'Classical stone garden pavilion ceremony dressed with roses',
        caption: 'The stone pavilion prepared for afternoon vows.',
      },
      {
        url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85',
        alt: 'Long white linen wedding reception table with delicate florals',
        caption: 'Long alabaster linen tables adorned with wild garden blooms.',
      },
      {
        url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=85',
        alt: 'Crystal glassware and warm wood reception table setting',
        caption: 'Evening banquet framed by crystal stems and amber light.',
      },
      {
        url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=85',
        alt: 'Gold wedding bands resting on natural linen paper',
        caption: 'Heirloom gold bands photographed on alabaster linen.',
      },
      {
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
        alt: 'Bride holding bouquet beside groom in warm golden backlight',
        caption: 'Golden hour portrait tucked beneath the garden trees.',
      },
    ],
  },
  {
    id: 'sofia-julian-tuscany',
    couple: 'Sofia & Julian',
    location: "Val d'Orcia, Tuscany",
    venue: 'Castello di Vicarello',
    date: 'June 2026',
    category: 'Destination',
    coverImage:
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1400&q=85',
    aspect: 'landscape',
    excerpt:
      'Framed by golden Tuscan ridges and unhurried afternoon stillness, Sofia and Julian gathered seventy guests for a sunlit weekend across the hills.',
    credits: {
      planner: 'Allegra Events',
      florals: 'Jardins de Toscane',
      attire: 'Monique Lhuillier & Tom Ford',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1600&q=85',
        alt: 'Bride and groom holding hands atop golden rolling hills',
        caption: 'Walking the quiet ridge as late-afternoon sun softened the valley.',
      },
      {
        url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1600&q=85',
        alt: 'Close-up of bride and groom hands over peach garden roses',
        caption: 'A quiet pause holding peach garden roses after the ceremony.',
      },
      {
        url: 'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?auto=format&fit=crop&w=1600&q=85',
        alt: 'Couple embracing beneath sheer veil in golden field',
        caption: 'Wind-swept veil moments across the estate meadow.',
      },
      {
        url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1600&q=85',
        alt: 'Outdoor floral ceremony aisle flanked by cypress trees',
        caption: 'Blush and ivory ceremony florals framing the garden aisle.',
      },
    ],
  },
  {
    id: 'elena-henrik-provence',
    couple: 'Elena & Henrik',
    location: 'Gordes, Provence',
    venue: 'Bastide de Gordes',
    date: 'May 2026',
    category: 'Intimate',
    coverImage:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=85',
    aspect: 'portrait',
    excerpt:
      'An intimate lakeside gathering of twenty-eight loved ones centered around linen, hand-tied roses, quiet vows, and unhurried conversation until dusk.',
    credits: {
      planner: 'Maison Camille',
      florals: 'Atelier Botanique',
      attire: 'Vivienne Westwood & Giorgio Armani',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1600&q=85',
        alt: 'Two wooden ceremony chairs adorned with roses by the water',
        caption: 'Two seats overlooking calm morning water before vows began.',
      },
      {
        url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1600&q=85',
        alt: 'Minimalist platinum wedding rings nestled in blush peonies',
        caption: 'Platinum rings nestled inside soft spring peonies.',
      },
      {
        url: 'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1600&q=85',
        alt: 'Intimate close-up of couple holding hands beside terracotta roses',
        caption: 'Warm terracotta roses paired with tailored dove-grey wool.',
      },
      {
        url: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=1600&q=85',
        alt: 'Newlyweds smiling together beside sunlit lake reflection',
        caption: 'Radiant portrait beside the water reflection at golden hour.',
      },
    ],
  },
  {
    id: 'ananya-dev-udaipur',
    couple: 'Ananya & Dev',
    location: 'Udaipur, India',
    venue: 'Taj Lake Palace',
    date: 'February 2026',
    category: 'Luxury Weddings',
    coverImage:
      'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=1400&q=85',
    aspect: 'portrait',
    excerpt:
      'Candlelit aisles, grand golden chandeliers, and quiet heirloom moments woven seamlessly inside a royal Indian wedding celebration.',
    credits: {
      planner: 'Royal Atelier Weddings',
      florals: 'Flora & Stone Jaipur',
      attire: 'Sabyasachi Couture',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=1600&q=85',
        alt: 'Luxury Indian wedding mandap glowing with chandeliers and candles',
        caption: 'The ceremonial mandap illuminated by hundreds of warm glass candles.',
      },
      {
        url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=85',
        alt: 'Vibrant floral centerpiece and crystal reception table',
        caption: 'Rich floral styling across the evening reception tables.',
      },
      {
        url: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=1600&q=85',
        alt: 'Bridal gown beneath chandelier and draped white ceiling',
        caption: 'Quiet preparation details before the evening festivities.',
      },
      {
        url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1600&q=85',
        alt: 'Gold wedding bands resting on natural linen',
        caption: 'Timeless gold bands documented in soft window light.',
      },
    ],
  },
  {
    id: 'camille-adrien-amalfi',
    couple: 'Camille & Adrien',
    location: 'Ravello, Amalfi Coast',
    venue: 'Belmond Hotel Caruso',
    date: 'October 2025',
    category: 'Pre-Wedding',
    coverImage:
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=85',
    aspect: 'landscape',
    excerpt:
      'An editorial coastal portrait session photographed at soft dawn—sheer cathedral veil trailing over stone, salt air, and understated tailoring.',
    credits: {
      planner: 'Studio Costiera',
      florals: 'Fiori di Ravello',
      attire: 'Celine & Loro Piana',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1600&q=85',
        alt: 'Editorial couple portrait with sheer veil by pebble shore',
        caption: 'Cathedral veil catching the calm coastal breeze at dawn.',
      },
      {
        url: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1600&q=85',
        alt: 'Couple embracing on dramatic coastal cliff shoreline',
        caption: 'Untamed sea stacks framing the morning walk along the shore.',
      },
      {
        url: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1600&q=85',
        alt: 'Black and white windswept veil kiss photograph',
        caption: 'Monochrome study of movement and sea wind.',
      },
    ],
  },
  {
    id: 'isabelle-luca-iceland',
    couple: 'Isabelle & Luca',
    location: 'Vik & Reykjavik, Iceland',
    venue: 'Black Sand Coastline',
    date: 'November 2025',
    category: 'Destination',
    coverImage:
      'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1400&q=85',
    aspect: 'tall',
    excerpt:
      'Dramatic volcanic cliffs, hushed mist rolling over the Atlantic, and windswept silk—an architectural destination elopement built for cinema.',
    credits: {
      planner: 'Nordic Atelier',
      florals: 'Moss & Linen Studio',
      attire: 'Dior Haute Couture & Saint Laurent',
    },
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1600&q=85',
        alt: 'Editorial bride and groom standing on black sand coast',
        caption: 'Quiet embrace beneath towering basalt sea stacks.',
      },
      {
        url: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1600&q=85',
        alt: 'Black and white editorial kiss through windswept bridal veil',
        caption: 'Filmed on monochrome stock as wind swept the veil skyward.',
      },
      {
        url: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=1600&q=85',
        alt: 'Couple walking down confetti-filled timber chapel aisle',
        caption: 'Warm celebration inside a candlelit timber chapel.',
      },
      {
        url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1600&q=85',
        alt: 'Couple holding hands across golden mountain ridge',
        caption: 'Closing twilight frame high above the coast.',
      },
    ],
  },
];
