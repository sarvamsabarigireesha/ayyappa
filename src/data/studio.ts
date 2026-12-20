/**
 * Central studio configuration.
 * Update name, monogram, city, contact info, and handles here to rebrand the entire site.
 */
export const STUDIO_CONFIG = {
  name: 'Maison Solenne',
  monogram: 'MS',
  tagline: 'Editorial Wedding Photography & Cinema',
  city: 'Lake Como, Italy',
  region: 'Available Worldwide',
  founded: '2017',
  seasonAvailability: 'Booking 2027 & 2028 Celebrations',
  email: 'atelier@maisonsolenne.com',
  phone: '+39 031 555 0194',
  whatsapp: '+39 340 555 0194',
  address: 'Via Regina 42, 22021 Bellagio CO, Italy',
  instagramHandle: '@maisonsolenne',
  instagramUrl: 'https://instagram.com',
  vimeoUrl: 'https://vimeo.com',
  pinterestUrl: 'https://pinterest.com',
  pressFeatures: [
    'VOGUE WEDDINGS',
    "HARPER'S BAZAAR",
    'OVER THE MOON',
    'TOGETHER JOURNAL',
    'KINFOLK',
  ],
  heroImage:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=85',
  philosophyImages: {
    primary:
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
    secondary:
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=85',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Films', href: '#films' },
  { label: 'Experience', href: '#experience' },
  { label: 'Journal', href: '#journal' },
  { label: 'Inquire', href: '#inquire' },
] as const;
