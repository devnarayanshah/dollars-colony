/**
 * DOLLARS COLONY - Site Configuration
 * Edit this file to update contact details, links, and content.
 */

const SITE_CONFIG = {
  domain: 'dollarscolony.in',
  projectName: 'DOLLARS COLONY @ VIAAN ENCLAVE',
  location: 'Kundapura, Karnataka',
  developer: 'Sri Brahmari Developers',

  // Contact - UPDATE THESE
  phone: '+919876543210',
  whatsapp: '919876543210',
  email: 'enquiries@dollarscolony.in',

  // WhatsApp pre-filled message
  whatsappMessage: 'Hi, I am interested in Dollars Colony @ Viaan Enclave, Kundapura. Please share more details.',

  // File paths - add your files when available
  brochureUrl: 'assets/documents/brochure.pdf',
  masterplanUrl: 'assets/documents/masterplan.pdf',

  // Google Maps embed URL (update with exact project coordinates when available)
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5!2d74.689!3d13.629!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba35b8c8c8c8c8d%3A0x0!2sKundapura%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1718000000000',

  // Analytics IDs - uncomment in index.html when ready
  googleAnalyticsId: 'GA_MEASUREMENT_ID',
  metaPixelId: 'META_PIXEL_ID',
  googleAdsConversionId: 'AW-CONVERSION_ID',

  highlights: [
    { icon: '🏘️', title: '5 Acre Premium Development' },
    { icon: '🏡', title: '53 Exclusive Villa Plots' },
    { icon: '📐', title: 'Lifestyle, Premium & Signature Plot Options' },
    { icon: '🏛️', title: 'Clubhouse & Lifestyle Amenities' },
    { icon: '🌿', title: 'Garden Sitting Lounge' },
    { icon: '🎠', title: 'Kids Play Area' },
    { icon: '🛣️', title: 'Wide Internal Roads' },
    { icon: '🔒', title: 'Gated Community' },
    { icon: '🏖️', title: 'Close to Beaches & Backwaters' }
  ],

  differentiators: [
    {
      title: 'First Premium Plotted Community with Clubhouse',
      desc: 'A rare plotted development in Kundapura with clubhouse and lifestyle amenities.'
    },
    {
      title: 'Coastal Lifestyle Advantage',
      desc: 'Close to beaches, backwaters, Kundapura town and NH66.'
    },
    {
      title: 'Limited 53 Plot Community',
      desc: 'A compact and exclusive villa plot community designed for long-term value.'
    },
    {
      title: 'Ideal for Multiple Buyers',
      desc: 'Suitable for holiday homes, retirement villas, NRI investment and future family homes.'
    }
  ],

  plotCollections: [
    {
      tier: 'Lifestyle Collection',
      size: '2000 – 3000 Sq.ft',
      desc: 'Ideal for holiday homes, retirement homes and smart coastal land investment.'
    },
    {
      tier: 'Premium Collection',
      size: '3500 Sq.ft',
      desc: 'Ideal for spacious villas, private gardens and family living.'
    },
    {
      tier: 'Signature Collection',
      size: '3500+ Sq.ft',
      desc: 'Limited larger plots for luxury coastal villas and legacy ownership.'
    }
  ],

  amenities: [
    { icon: '🛋️', title: 'Reception Lounge' },
    { icon: '🎱', title: 'Indoor Games' },
    { icon: '🎪', title: 'Multipurpose Hall' },
    { icon: '💪', title: 'Gym & Fitness Zone' },
    { icon: '🚻', title: 'Common Washrooms' },
    { icon: '🌅', title: 'Terrace Activity Zone' },
    { icon: '🌳', title: 'Garden Sitting Lounge' },
    { icon: '🎠', title: 'Kids Play Area' },
    { icon: '🌱', title: 'Landscaped Greens' },
    { icon: '🛣️', title: 'Wide Internal Roads' }
  ],

  distances: [
    { icon: '🏙️', place: 'Kundapura Town', time: '3 to 4 mins' },
    { icon: '🛣️', place: 'NH66', time: '3 to 4 mins' },
    { icon: '🚂', place: 'Kundapura Railway Station', time: 'Approx. 10 mins' },
    { icon: '🏖️', place: 'Kodi Beach', time: 'Approx. 10 mins' },
    { icon: '🌊', place: 'Maravanthe Beach', time: 'Approx. 15 mins' },
    { icon: '🎓', place: 'Schools & Colleges', time: 'Within 5 to 10 mins' },
    { icon: '🏥', place: 'Hospitals', time: 'Within 5 to 10 mins' },
    { icon: '🛒', place: 'Daily Conveniences', time: 'Within 5 mins' }
  ],

  kundapuraPoints: [
    'Coastal lifestyle appeal',
    'Beaches and backwaters',
    'NH66 connectivity',
    'Strong NRI and coastal Karnataka connection',
    'Rising second-home demand',
    'Limited premium plotted communities',
    'Long-term land ownership value'
  ],

  documents: [
    { id: 'layout', title: 'Layout Plan', icon: '📋', url: '', available: false },
    { id: 'approval', title: 'Approval Documents', icon: '✅', url: '', available: false },
    { id: 'legal', title: 'Legal Documents', icon: '📜', url: '', available: false },
    { id: 'payment', title: 'Payment Schedule', icon: '💰', url: '', available: false },
    { id: 'booking', title: 'Booking Process', icon: '📝', url: '', available: false }
  ],

  bookingSteps: [
    'Enquiry',
    'Brochure Shared',
    'Site Visit / Virtual Presentation',
    'Plot Selection',
    'Token / Blocking',
    'Agreement',
    'Registration'
  ],

  faqs: [
    {
      q: 'Where is Dollars Colony located?',
      a: 'Dollars Colony @ Viaan Enclave is located in Kundapura, Karnataka — close to Kundapura town, NH66, beaches and backwaters.'
    },
    {
      q: 'What are the plot sizes available?',
      a: 'We offer three collections: Lifestyle (2000–3000 sq.ft), Premium (3500 sq.ft), and Signature (3500+ sq.ft) villa plots.'
    },
    {
      q: 'Is it a gated community?',
      a: 'Yes, Dollars Colony is a gated community with wide internal roads, landscaped greens and planned infrastructure.'
    },
    {
      q: 'What amenities are planned?',
      a: 'The project includes a clubhouse with reception lounge, indoor games, multipurpose hall, gym, terrace activity zone, garden sitting lounge, kids play area and more.'
    },
    {
      q: 'How far is it from Kundapura town?',
      a: 'Kundapura town is approximately 3 to 4 minutes away from the project.'
    },
    {
      q: 'How far is it from Kodi Beach and Maravanthe Beach?',
      a: 'Kodi Beach is approximately 10 minutes away, and Maravanthe Beach is approximately 15 minutes away.'
    },
    {
      q: 'Can NRIs buy plots?',
      a: 'Yes, Dollars Colony is suitable for NRI buyers looking for coastal land investment, holiday homes or future family homes in Karnataka.'
    },
    {
      q: 'Can I build a villa later?',
      a: 'Yes, you can purchase a plot now and build your villa at a later stage as per approved layout and local regulations.'
    },
    {
      q: 'What is the booking process?',
      a: 'The process includes enquiry, brochure sharing, site visit, plot selection, token/blocking, agreement and registration.'
    },
    {
      q: 'Who is the developer?',
      a: 'Dollars Colony is developed by Sri Brahmari Developers, focused on thoughtfully planned land and lifestyle communities in coastal Karnataka.'
    }
  ]
};
