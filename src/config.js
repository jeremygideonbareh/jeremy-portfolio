// ---------------------------------------------------------------------------
// Site content in one place. Edit these to make the portfolio yours.
// ---------------------------------------------------------------------------

export const SITE = {
  name: 'Jeremy',
  // Inbox for "Start a project", "Send this brief" and "Copy the address".
  email: 'cloudlyconfusing@gmail.com',
  // Formspree form URL (https://formspree.io/f/...). Empty or failing: the form opens a pre-filled email.
  formEndpoint: 'https://formspree.io/f/xljbnojw',
  // TODO(owner): your profiles, e.g. [['Instagram', 'https://instagram.com/you'], ['LinkedIn', 'https://linkedin.com/in/you']]
  socials: [],
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
};

// Palettes for the configurator.
export const PALETTES = {
  stone:   { label: 'Stone',   bg: '#ebe7e0', surface: '#dcd6cc', ink: '#16171a', muted: '#6f6a62', accent: '#2f3b4a', accent2: '#9fb0c2' },
  glacier: { label: 'Glacier', bg: '#eef3f6', surface: '#d9e3ea', ink: '#0d1620', muted: '#5b6b78', accent: '#3b5a78', accent2: '#a9c1d6' },
  moss:    { label: 'Moss',    bg: '#eceee6', surface: '#d9ddcd', ink: '#141a12', muted: '#646b5c', accent: '#3e5240', accent2: '#a7b39a' },
  noir:    { label: 'Noir',    bg: '#0c0d10', surface: '#181a1f', ink: '#e8e4dc', muted: '#8a8d96', accent: '#c9d4df', accent2: '#5d6b80' },
  rose:    { label: 'Rose',    bg: '#f2ebe8', surface: '#e3d5d0', ink: '#251718', muted: '#86706c', accent: '#6e3a3c', accent2: '#c7a7a3' },
  night:   { label: 'Night',   bg: '#11151d', surface: '#1c2330', ink: '#e8e4dc', muted: '#8d97a8', accent: '#e6d8bf', accent2: '#7f93ad' },
};

export const FONTS = {
  grotesk: { label: 'Grotesk', display: '"Bricolage Grotesque Variable", system-ui, sans-serif', body: '"Bricolage Grotesque Variable", system-ui, sans-serif', weight: 700, tracking: -0.04 },
  serif:   { label: 'Serif',   display: '"Instrument Serif", Georgia, serif', body: '"Bricolage Grotesque Variable", system-ui, sans-serif', weight: 400, tracking: -0.02 },
  mono:    { label: 'Mono',    display: '"JetBrains Mono Variable", ui-monospace, monospace', body: '"JetBrains Mono Variable", ui-monospace, monospace', weight: 700, tracking: -0.05 },
};

export const DEFAULT_HEADLINES = {
  store: 'Made slowly. Shipped fast.',
  portfolio: 'Work that speaks first.',
  app: 'Your day, beautifully sorted.',
  website: 'The coffee your street deserves.',
};

export const DEFAULT_CONFIG = {
  type: 'store',
  name: 'Kiln & Co.',
  headline: '',
  palette: 'stone',
  font: 'grotesk',
  layout: 'split',
  radius: 14,
  motion: 'lively',
  photos: ['/images/kiln-1.webp', '/images/kiln-2.webp', '/images/kiln-3.webp', '/images/kiln-4.webp'],
};

// Real launches, all live on GitHub Pages. `repo` is the Pages path under PAGES_HOST;
// `shot` lives in public/images/work/<shot>.webp (and <shot>-m.webp for the featured phone shots).
// `featured` builds run in the speed run and on the podium; their `cfg` is the closest pit-stop
// setup, so visitors can start their own build from that style.
// `concept: true` marks self-initiated demos (per the repo description).
// filter chips in the classification, in display order
export const CATEGORIES = [
  ['store', 'Stores'],
  ['food', 'Food & bakeries'],
  ['brand', 'Brands & services'],
  ['learn', 'Schools & events'],
  ['portfolio', 'Portfolios'],
  ['app', 'Apps & games'],
];

export const PAGES_HOST = 'https://jeremygideonbareh.github.io';

export const WORK = [
  { repo: 'the-ark-music-shillong', cat: 'learn', line: 'Music classes, Shillong', shot: 'the-ark-music-shillong', title: 'The ARK Music', kind: 'Music school', year: '2026', featured: true,
    summary: 'Motion-led site for a Shillong music school. Singing, piano, guitar and violin, with admissions up front.',
    cfg: { type: 'website', name: 'The ARK', palette: 'stone', font: 'grotesk', layout: 'split', radius: 18, motion: 'max', headline: 'Inspiring musicians, one note at a time.' } },
  { repo: 'meghalaya-mun', cat: 'learn', line: 'Model UN conference', shot: 'meghalaya-mun', title: 'Meghalaya MUN', kind: 'Event site', year: '2026', featured: true,
    summary: 'Cinematic site for the 7th international Shillong edition of Meghalaya Model United Nations.',
    cfg: { type: 'website', name: 'MMUN', palette: 'night', font: 'grotesk', layout: 'split', radius: 14, motion: 'max', headline: 'Meghalaya Model United Nations.' } },
  { repo: 'robert-junior-patisserie', cat: 'food', line: 'Pastries via WhatsApp', shot: 'robert-junior-patisserie', title: 'Robert Junior', kind: 'Pâtisserie', year: '2026', featured: true, concept: true,
    summary: 'Illustrated pâtisserie site with Three.js and Blender touches, and orders straight to WhatsApp.',
    cfg: { type: 'store', name: 'Robert Junior', palette: 'rose', font: 'serif', layout: 'split', radius: 6, motion: 'lively', headline: 'Good day? Pastries.' } },
  { repo: 'ri-and-last', cat: 'store', line: 'Handwoven Eri silk', shot: 'ri-and-last', title: 'Ri & Last', kind: 'Online store', year: '2026', featured: true,
    summary: 'Handwoven Eri silk from Khweng, Meghalaya. Slow, textile-first storytelling and a collection to shop.',
    cfg: { type: 'store', name: 'Ri & Last', palette: 'noir', font: 'serif', layout: 'editorial', radius: 22, motion: 'calm', headline: 'Woven slowly, in the hills of Khweng.' } },
  { repo: 'artha-equities', cat: 'brand', line: 'Portfolio diagnostics', shot: 'artha-equities', title: 'Artha Equities', kind: 'Fintech site', year: '2026', featured: true, concept: true,
    summary: 'Research-house site that turns a holdings statement into a clear, readable diagnostic.',
    cfg: { type: 'website', name: 'Artha', palette: 'night', font: 'serif', layout: 'split', radius: 8, motion: 'calm', headline: 'Know what you own.' } },
  { repo: 'dream_craft', url: 'https://mynsera.in/', cat: 'store', line: 'Handmade invitations', shot: 'dream-craft', title: 'Mynséra', kind: 'Online store', year: '2026', featured: true,
    summary: 'Handmade invitations, florals and keepsakes from Shillong, with a quote in about two minutes.',
    cfg: { type: 'store', name: 'Mynséra', palette: 'rose', font: 'serif', layout: 'split', radius: 28, motion: 'lively', headline: 'Invitations, florals & keepsakes made by hand.' } },
  { repo: 'gb-the-baby-spot', cat: 'store', line: 'Kids wear & toys', shot: 'gb-the-baby-spot', title: 'G.B The Baby Spot', kind: 'Online store', year: '2026', featured: true,
    summary: 'Kids wear, toys and accessories in Shillong, ordered over WhatsApp with home delivery.',
    cfg: { type: 'store', name: 'G.B The Baby Spot', palette: 'stone', font: 'serif', layout: 'split', radius: 24, motion: 'lively', headline: 'Everything your little one needs.' } },
  { repo: 'kiki-garod-portfolio', cat: 'portfolio', line: 'Filmmaker portfolio', shot: 'kiki-garod-portfolio', title: 'Kiki Garod', kind: 'Portfolio', year: '2026', featured: true,
    summary: 'Dark, cinematic portfolio for an award-winning filmmaker and storyteller.',
    cfg: { type: 'portfolio', name: 'Kiki Garod', palette: 'noir', font: 'grotesk', layout: 'editorial', radius: 2, motion: 'calm', headline: 'Filmmaker. Storyteller.' } },
  { repo: 'paws-for-change-india', cat: 'brand', shot: 'paws-for-change-india', title: 'Paws for Change', kind: 'NGO site', year: '2026', line: 'Rescue & adoption NGO', summary: 'Rescue, rehabilitation and adoption site for an animal-welfare NGO working across India, built around donations and its programmes.' },
  { repo: 'pet-grooming-website-', cat: 'brand', shot: 'pet-grooming-website', title: 'A-1 Enterprises', kind: 'Business site', year: '2026', line: 'Pet care & grooming, Shillong', summary: 'Pet care in Shillong. Training, grooming, boarding and rehabilitation services, with bookings a tap away.' },
  { repo: 'Gods-creatures-pet-groomers', url: 'https://godscreaturespet.in/', cat: 'brand', shot: 'gods-creatures', title: 'Gods Creatures', kind: 'Pet grooming', year: '2026', line: 'Pet grooming & boarding, Shillong', summary: 'Pet grooming and boarding in Shillong. Services, gallery, a store and appointment booking.' },
  { repo: '-gntschoolofphotography', cat: 'learn', shot: 'gntschoolofphotography', title: 'GNT School of Photography', kind: 'Course site', year: '2026', line: 'Batches, fees, enrolment', summary: 'Learn photography the right way: a two-month course site with batches, curriculum, fees and enrolment.' },
  { repo: 'gntportraits', cat: 'portfolio', shot: 'gntportraits', title: 'Glorianatasha', kind: 'Portfolio', year: '2026', line: 'Portrait photographer', summary: 'Image-first portfolio for a portrait photographer. Love stories and cinematic memories.' },
  { repo: 'ssajin-studio', cat: 'portfolio', shot: 'ssajin-studio', title: 'Ssajin Studio', kind: 'Photography studio', year: '2026', line: 'Wedding & event photography', summary: 'Documentary wedding and event photography by Kekhriezalie Keretsu.' },
  { repo: 'lifetouch-photography', cat: 'portfolio', shot: 'lifetouch-photography', title: 'Lifetouch Photography', kind: 'Photography studio', year: '2026', concept: true, line: 'Wedding & event photography, Shillong', summary: 'Misty, arch-framed site for a Shillong wedding studio, with each album told as its own chapter.' },
  { repo: 'imprint-Studio', cat: 'portfolio', shot: 'imprint-studio', title: 'Imprint Studio', kind: 'Photography studio', year: '2026', concept: true, line: 'Wedding photography & films, Shillong', summary: 'Wedding photography and films from Shillong, told in pinned chapters that end in a photo tunnel.' },
  { repo: 'the-roots-shillong', cat: 'brand', shot: 'the-roots-shillong', title: 'The Roots', kind: 'Events & creative studio', year: '2026', concept: true, line: 'Events, photo, live & print, Shillong', summary: 'All-in-one creative and event partner in Shillong. Events, photo and video, live streaming, design and print, opening with an animated logo.' },
  { repo: 'the-roots-shillong-portfolio', cat: 'portfolio', shot: 'the-roots-shillong-portfolio', title: 'The Roots: Selected Work', kind: 'Studio portfolio', year: '2026', concept: true, line: 'Photography, film & design', summary: 'Editorial, scroll-driven portfolio of The Roots\' photography, film, design and live productions since 2018.' },
  { repo: 'Lynettes-Dhara-Collection', cat: 'store', shot: 'lynettes-dhara-collection', title: 'Lynette’s Dhara Collection', kind: 'Boutique showcase', year: '2026', concept: true, line: 'Khasi wear, Shillong', summary: 'Khasi wear boutique at home in Shillong. Dhara, Khor, Muka and more by colour, with WhatsApp enquiries in one tap.' },
  { repo: 'JMJ-Events-Interiors-', cat: 'brand', shot: 'jmj-events-interiors', title: 'JMJ Events & Interiors', kind: 'Business site', year: '2026', line: 'Weddings & interiors, Bangalore', summary: 'Wedding planning and interior design studio in Bangalore, with a quote request on every screen.' },
  { repo: 'Dr-Bernard', cat: 'brand', shot: 'dr-bernard', title: 'Dr. Bernard T. Lyngdoh', kind: 'Clinic site', year: '2026', concept: true, line: 'Neuro & spine clinic, Shillong', summary: 'Concept site for a neurosurgeon\'s clinic in Shillong, with a 3D spine built in Three.js at the top of the page.' },
  { repo: 'avana-homes', cat: 'brand', shot: 'avana-homes', title: 'Avana Real Estate', kind: 'Property site', year: '2026', concept: true, line: 'Land & homes, Shillong', summary: 'Property listings around Shillong with the price, size and distance up front, saved homes and tour booking.' },
  { repo: 'avana-real-estate-meghalaya', cat: 'brand', shot: 'avana-real-estate-meghalaya', title: 'Avana: Above the Clouds', kind: 'Property site', year: '2026', concept: true, line: 'Scroll-led property story', summary: 'A second, more cinematic take on Avana Real Estate. A hill house in the clouds leads into areas, listings and WhatsApp enquiries.' },
  { repo: 'the-roots-print-store', cat: 'store', shot: 'the-roots-print-store', title: 'The Roots Print Store', kind: 'Online store', year: '2026', concept: true, line: 'Custom printing, Shillong', summary: 'Online print store for stickers, wedding invitations, signage and packaging, with a product configurator and a cart.' },
  { repo: 'rosies-boutique-shillong', cat: 'store', shot: 'rosies-boutique-shillong', title: 'Rosie’s Boutique', kind: 'Boutique showcase', year: '2026', concept: true, line: 'Korean tweed & knits, Shillong', summary: 'Korean tweed, knits and winter coats from a boutique in Rynjah. Browse the rail, then enquire about a piece on WhatsApp.' },
  { repo: 'bloom-box-shillong', cat: 'store', shot: 'bloom-box-shillong', title: 'Bloom Box', kind: 'Florist site', year: '2026', concept: true, line: 'Korean-wrapped florals, Shillong', summary: 'Florist site with a 3D bouquet that unwraps as you scroll, and a studio for building your own.' },
  { repo: 'firstbite-np', cat: 'food', shot: 'firstbite-np', title: 'First Bite', kind: 'Cookie shop', year: '2026', concept: true, line: 'Gooey cookies, Lalitpur, Nepal', summary: 'Eggless cookies from Lalitpur, Nepal. A 3D cookie box unties on scroll, and you can build your own box to order.' },
  { repo: 'Dr-Donald-Bareh', cat: 'brand', shot: 'dr-donald-bareh', title: 'Dr. Donald R. Bareh', kind: 'Clinic site', year: '2026', concept: true, line: 'Internal medicine, Shillong', summary: 'Concept site for a consultant physician in Shillong, with an appointment scheduler and a check-up planner.' },
  { repo: 'beenabakehouse', cat: 'food', shot: 'beenabakehouse', title: 'Beena’s Bake House', kind: 'Bakery site', year: '2026', line: 'Homemade cakes since 2000', summary: 'Homemade cakes in Trivandrum since 2000. Custom butter cakes made to order and delivered.' },
  { repo: 'irene-bakery', cat: 'food', shot: 'irene-bakery', title: 'Irene Bakes', kind: 'Bakery site', year: '2026', line: 'Cakes & pastries, Shillong', summary: 'Fresh cakes, pastries and baked goods from Madanrting, Shillong, with a menu you can order from.' },
  { repo: 'crumbs-bakery-', url: 'https://crumbsbakery.in/', cat: 'food', shot: 'crumbs-bakery', title: 'Crumbs Bakery & Cafe', kind: 'Bakery & café', year: '2026', line: 'Café & bakery, Shillong', summary: 'Bakery and café in Shillong. Tiramisu, cream puffs and cheesecake for dine-in, takeaway and delivery.' },
  { repo: 'savor-by-dee', url: 'https://savorbydee.in/', cat: 'food', shot: 'savor-by-dee', title: 'Savor by Dee', kind: 'Online bakery', year: '2026', line: 'Cakes & desserts, Shillong', summary: 'Bakery in Shillong taking online orders for handcrafted cakes, custom cakes, cheesecakes, cookies and savoury bakes, for pickup or delivery.' },
  { repo: 'chelsea-man-spa-mobile', cat: 'app', shot: 'chelsea-man-spa-mobile', title: 'Chelsea Man Spa', kind: 'Mobile app', year: '2026', line: 'Booking app · Google sign-in', summary: 'Booking app for a men\'s grooming spa in Dubai Marina. Google sign-in and live bookings on Firebase.' },
  { repo: 'FLY-OUTLANDISH-TUITION-CENTRE-', cat: 'learn', shot: 'fly-outlandish-tuition-centre', title: 'Fly Outlandish', kind: 'Tuition site', year: '2026', line: 'Maths & sciences, Tura', summary: 'Maths, physics and chemistry tuition in Tura, Meghalaya. Subjects, schedule, fees and reviews.' },
  { repo: 'virtual-tapes-acoustics', cat: 'brand', shot: 'virtual-tapes-acoustics', title: 'Virtual Tapes', kind: 'Business site', year: '2026', line: 'Architectural acoustics', summary: 'Architectural acoustics for studios, commercial spaces and audiophile rooms.' },
  { repo: 'website-development-homepage', url: 'https://rogue.codes/', cat: 'brand', shot: 'bridging-beyond', title: 'Bridging Beyond', kind: 'Agency site', year: '2026', line: 'Web & AI agency', summary: 'Cinematic agency site for custom websites, AI agents and mobile apps. A three-screen scroll story.' },
  { repo: 'aliquot-lab-manager', cat: 'app', shot: 'aliquot-lab-manager', title: 'Aliquot', kind: 'Web app', year: '2026', line: 'Chemistry lab manager', summary: 'Chemistry lab manager with automated inventory, predictive reorders, calibration tracking and pre-lab modules.' },
  { repo: 'resume-analyser', cat: 'app', shot: 'resume-analyser', title: 'ResumeLab', kind: 'Web app', year: '2026', line: 'In-browser ATS scoring', summary: 'ATS résumé analyser: upload a CV and get a score, a category breakdown and fixes, all in the browser.' },
  { repo: 'buccaneer-dash', cat: 'app', shot: 'buccaneer-dash', title: 'Buccaneer Dash', kind: 'Browser game', year: '2026', line: 'Three.js pirate racer', summary: 'Open-world, low-poly pirate sailing and racing game built in Three.js. Playable in the browser.' },
  { repo: 'gym_website', cat: 'brand', shot: 'gym-website', title: 'FitForge Pro', kind: 'Website', year: '2026', line: 'Fitness coaching', summary: 'Coaching site for strength, hypertrophy and nutrition programmes, with a free first step.' },
  { repo: 'barber-shop-demo', cat: 'brand', shot: 'barber-shop-demo', title: 'Orthon Barber House', kind: 'Website', year: '2026', concept: true, line: 'Barber booking, Athens', summary: 'Booking-first site for a barber house in Athens. By appointment only.' },
].map((w) => ({ ...w, url: w.url || `${PAGES_HOST}/${w.repo}/` })); // a `url` on the entry wins (sites on their own domain)
