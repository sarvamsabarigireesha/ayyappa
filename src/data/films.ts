import type { WeddingFilm } from '../types';

export const WEDDING_FILMS: WeddingFilm[] = [
  {
    id: 'film-como-echoes',
    couple: 'Isabelle & Luca',
    title: 'Wild Wind & Still Water',
    location: 'Black Sand Coast & Highlands',
    duration: '04:38',
    durationSeconds: 278,
    year: '2026',
    format: '4K Cinema · Super 8mm',
    poster:
      'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1800&q=85',
    featured: true,
    synopsis:
      'Woven from ocean wind, live cello strings, and hushed vows spoken between volcanic sea stacks at the edge of the Atlantic.',
    music: 'Original Cello Suite in E Minor — Recorded in Milan',
    chapters: [
      {
        time: '00:00',
        title: 'Coastal Dawn',
        subtitle: '“We woke to silver mist resting quietly along the ridge.”',
        image:
          'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1800&q=85',
      },
      {
        time: '01:12',
        title: 'Veil in Motion',
        subtitle: '“Every road we took somehow led to this exact afternoon.”',
        image:
          'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1800&q=85',
      },
      {
        time: '02:36',
        title: 'Golden Ridge',
        subtitle: '“To slow evenings, wide horizons, and a life built together.”',
        image:
          'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1800&q=85',
      },
      {
        time: '03:54',
        title: 'Candlelit Toast',
        subtitle: '“Keep the lights low and the music playing.”',
        image:
          'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=85',
      },
    ],
  },
  {
    id: 'film-tuscany-gold',
    couple: 'Sofia & Julian',
    title: 'Beneath Tuscan Light',
    location: "Val d'Orcia, Italy",
    duration: '03:52',
    durationSeconds: 232,
    year: '2026',
    format: '4K Anamorphic',
    poster:
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1400&q=85',
    synopsis:
      'An airy, sun-warmed film following a three-day estate takeover across garden pavilions, floral aisles, and amber rolling hills.',
    music: 'Chamber Piano & Ambient Field Recordings',
    chapters: [
      {
        time: '00:00',
        title: 'Garden Pavilion',
        subtitle: '“Seventy loved ones gathering where the hills meet the sky.”',
        image:
          'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1600&q=85',
      },
      {
        time: '01:25',
        title: 'Golden Walk',
        subtitle: '“Silence, warm wind, and the promises we waited years to speak.”',
        image:
          'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1600&q=85',
      },
      {
        time: '02:48',
        title: 'Long Linen Table',
        subtitle: '“Laughter echoing long after the sun slipped away.”',
        image:
          'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85',
      },
    ],
  },
  {
    id: 'film-paris-atelier',
    couple: 'Claire & Matteo',
    title: 'Veil & Monochrome',
    location: 'Lake Como, Italy',
    duration: '04:14',
    durationSeconds: 254,
    year: '2025',
    format: '16mm Film & Digital',
    poster:
      'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1400&q=85',
    synopsis:
      'A poetic black-and-white and warm-tone love letter cut with deliberate stillness, textured grain, and intimate afternoon portraits.',
    music: 'Strings in D Major — Milan Session',
    chapters: [
      {
        time: '00:00',
        title: 'First Light',
        subtitle: '“Warm sunlight filtering quietly through the trees.”',
        image:
          'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
      },
      {
        time: '01:50',
        title: 'Windswept Study',
        subtitle: '“Holding onto the stillness as everything moved around us.”',
        image:
          'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?auto=format&fit=crop&w=1600&q=85',
      },
      {
        time: '03:10',
        title: 'Golden Meadow',
        subtitle: '“Every promise carried gently into the evening.”',
        image:
          'https://images.unsplash.com/photo-1546032996-6dfacbacbf3f?auto=format&fit=crop&w=1600&q=85',
      },
    ],
  },
];
