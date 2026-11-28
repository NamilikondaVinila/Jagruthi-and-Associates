import {
  Calculator, Percent, BadgeCheck, Building2, Briefcase, UserSquare2, FileCheck, Store,
  ShieldCheck, FileSignature, Gem, CreditCard, ClipboardCheck, Globe2, Users, KeyRound, FileBarChart,
} from 'lucide-react';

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
  branches: ['SR Nagar', 'KPHB', 'Nallakunta', 'LB Nagar'],
  mapQuery: '3-5-41 Shanthinagar, Sircilla, Telangana 505301',
  googleProfile: 'https://share.google/hFn3z3ZN1o6waGdp1',
  instagram: 'https://www.instagram.com/jagruthi_tax_services/',
  instagramHandle: '@jagruthi_tax_services',
};

// Services shown on the Services page (and counted on the Home page).
export const SERVICES = [
  { icon: Calculator, name: 'Income Tax Returns', desc: 'Return filing for individuals, firms and companies.' },
  { icon: Percent, name: 'TDS Returns', desc: 'Quarterly TDS return filing and reconciliation.' },
  { icon: BadgeCheck, name: 'GST Registrations & Filings', desc: 'GST registration and monthly / annual returns.' },
  { icon: Building2, name: 'Company & Firm Registrations', desc: 'Private limited, LLP, partnership and proprietorship set-up.' },
  { icon: Briefcase, name: 'MCA Filings', desc: 'Annual returns and ROC compliance for companies and LLPs.' },
  { icon: UserSquare2, name: 'Accounting and HR Services', desc: 'Bookkeeping, payroll and HR support.' },
  { icon: FileCheck, name: 'Labour Licence', desc: 'Registration and renewal of labour licences.' },
  { icon: Store, name: 'Trade Licence', desc: 'Obtaining and renewing local trade licences.' },
  { icon: ShieldCheck, name: 'MSME Licence (Udyam Registration)', desc: 'Udyam registration for micro, small and medium enterprises.' },
  { icon: FileSignature, name: 'Trademark Registrations', desc: 'Trademark search, filing and follow-up.' },
  { icon: Gem, name: 'Net Worth Certificate (US/UK/CA)', desc: 'Net worth certificates for visa and financial purposes.' },
  { icon: CreditCard, name: 'Loan Processing', desc: 'Home loan, personal loan, business loan, PMEGP and Mudra loan documentation.' },
  { icon: ClipboardCheck, name: 'Internal Audits', desc: 'Review of internal controls and processes.' },
  { icon: Globe2, name: 'Import Export License (IEC)', desc: 'IEC registration for import and export businesses.' },
  { icon: Users, name: 'PT, PF & ESI Compliance', desc: 'Registration and return filing for PT, PF and ESI.' },
  { icon: KeyRound, name: 'Digital Signature Services', desc: 'Class 3 digital signature certificates (DSC) for filings and tenders.' },
  { icon: FileBarChart, name: 'Project Reports Preparation', desc: 'Project reports and CMA data for bank loans and subsidies.' },
];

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
