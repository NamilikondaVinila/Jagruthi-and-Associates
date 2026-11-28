// One place for the firm's details. Change them here and every page updates.
export const FIRM = {
  name: 'Jagruthi & Associates',
  tagline: 'Chartered Accountants',
  phones: ['7207401601', '8885801601'],
  // Number used for the WhatsApp button (country code + number, no spaces).
  whatsapp: '917207401601',
  email: 'jagruthiandassociates@gmail.com',
  address: [
    '3-5-41, Shanthinagar, Near Varalakshmi Function Hall,',
    'Sircilla, Dist: Rajanna Sircilla, Telangana - 505301',
  ],
  branches: ['KPHB', 'Nallakunta', 'LB Nagar'],
  mapQuery: '3-5-41 Shanthinagar, Sircilla, Telangana 505301',
};

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const telLink = (n) => `tel:+91${n}`;
export const whatsappLink = (text = 'Hello, I would like to enquire about your services.') =>
  `https://wa.me/${FIRM.whatsapp}?text=${encodeURIComponent(text)}`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FIRM.mapQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(FIRM.mapQuery)}&output=embed`;
