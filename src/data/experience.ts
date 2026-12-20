import type { ExperiencePackage } from '../types';

export const EXPERIENCE_PACKAGES: ExperiencePackage[] = [
  {
    id: 'intimate-collection',
    numeral: 'I',
    name: 'The Intimate Collection',
    tagline: 'For micro-weddings & refined single-day affairs',
    investment: 'From €6,800',
    duration: '8 Hours Coverage',
    description:
      'Thoughtfully tailored for celebrations of up to 45 guests, preserving the tenderness and architectural calm of your day without intrusion.',
    deliverables: [
      'Lead Photographer & Creative Director',
      '8 Hours of Editorial & Documentary Coverage',
      '500+ Hand-Graded High-Resolution Images',
      'Curated Private Online Gallery & Print Shop',
      'Preview Edit Within 72 Hours',
      'Custom Linen-Bound Keepsake Proof Box',
    ],
    note: 'Optional 35mm film rolls and cinema highlight reel available upon request.',
  },
  {
    id: 'signature-weekend',
    numeral: 'II',
    name: 'The Signature Weekend',
    tagline: 'Photography & cinema across your entire celebration',
    investment: 'From €12,500',
    duration: '2–3 Days Coverage',
    recommended: true,
    description:
      'Our most commissioned collection, blending fine-art stills and heirloom motion to tell the complete rhythm from welcome soirée to farewell brunch.',
    deliverables: [
      '2 Photographers & 2 Cinematographers',
      'Welcome Evening + Full Wedding Day + Farewell',
      '900+ Editorial Stills on Digital & 35mm Film',
      '5-Minute Signature Highlight Film (4K & Super 8mm)',
      'Full Ceremony & Speeches Documentary Film',
      'Handcrafted Italian Leather Heirloom Album (80 pages)',
    ],
    note: 'We accept only twelve Signature Weekend commissions each calendar year.',
  },
  {
    id: 'destination-bespoke',
    numeral: 'III',
    name: 'The Destination Bespoke',
    tagline: 'Multi-day global affairs & couture productions',
    investment: 'Custom Proposal',
    duration: 'Multi-Day Worldwide',
    description:
      'Designed for multi-event destination weddings across Europe, India, and beyond—including full creative direction, scouting, and archival production.',
    deliverables: [
      'Full Studio Team (Photo, Cinema & Editorial Producer)',
      'Complimentary Pre-Wedding / Engagement Session',
      'On-Location Scouting & Timeline Art Direction',
      'Same-Day Editorial Select Gallery for Press & Guests',
      'Feature Documentary Film + Teaser Trailer',
      'Two Bespoke Archival Linen Albums & Parent Editions',
    ],
    note: 'Includes concierge travel coordination and bespoke post-production priority.',
  },
];
