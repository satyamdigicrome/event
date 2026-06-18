const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const services = [
  {
    slug: 'event-rentals',
    name: 'Event Rentals',
    icon: '🎪',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b8?w=900&q=80',
    desc: 'Premium tents, tables, seating, staging, lighting, and event essentials styled for your venue.',
  },
  {
    slug: 'wedding-rentals',
    name: 'Wedding Rentals & Planning',
    icon: '💍',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80',
    desc: 'Wedding rentals, planning support, vendor coordination, and dream venue booking in one calm package.',
  },
  {
    slug: 'event-planning',
    name: 'Event Planning',
    icon: '📋',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=900&q=80',
    desc: 'Concept, budget, vendor sourcing, venue booking, timeline planning, and day-of execution.',
  },
  {
    slug: 'corporate-events',
    name: 'Corporate Events',
    icon: '🏢',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80',
    desc: 'Polished rentals and production support for launches, conferences, meetings, and brand events.',
  },
  {
    slug: 'private-parties',
    name: 'Private Parties',
    icon: '🥂',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=80',
    desc: 'Beautiful setups for birthdays, anniversaries, showers, graduations, and personal celebrations.',
  },
  {
    slug: 'food-vendors',
    name: 'Food Vendors',
    icon: '🍽️',
    image: 'https://images.unsplash.com/photo-1555244162-803834055ca5?w=900&q=80',
    desc: 'Trusted caterers, chefs, food trucks, and tasting-friendly vendor matches for your event style.',
  },
  {
    slug: 'mobile-carts',
    name: 'Mobile Coffee, Snack & Dessert Carts',
    icon: '☕',
    image: 'https://images.unsplash.com/photo-1511081692775-05d0f180a065?w=900&q=80',
    desc: 'Guest-loved coffee carts, snack carts, and dessert stations for weddings and celebrations.',
  },
  {
    slug: 'balloon-backdrops-event-decor',
    name: 'Balloon, Backdrops & Event Decor',
    icon: '🎈',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=900&q=80',
    desc: 'Balloon installations, floral walls, backdrops, signage, props, and complete event decor.',
  },
  {
    slug: 'bounce-house-rentals',
    name: 'Bounce House Rentals',
    icon: '🏰',
    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=900&q=80',
    desc: 'Clean, fun bounce houses and inflatable play features for family parties and outdoor events.',
  },
  {
    slug: 'tent-rentals',
    name: 'Tent Rentals',
    icon: '⛺',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900&q=80',
    desc: 'Frame tents, clearspan structures, canopies, sidewalls, lighting, and weather-ready layouts.',
  },
  {
    slug: 'table-chair-rentals',
    name: 'Table & Chair Rentals',
    icon: '🪑',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80',
    desc: 'Dining tables, cocktail tables, Chiavari chairs, lounge seating, linens, and floor-plan setup.',
  },
  {
    slug: 'photo-booth-rentals',
    name: 'Photo Booth Rentals',
    icon: '📸',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=80',
    desc: 'Modern photo booths with custom backdrops, instant prints, digital sharing, and event branding.',
  },
  {
    slug: 'stage-rentals',
    name: 'Stage Rentals',
    icon: '🎭',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=900&q=80',
    desc: 'Modular staging for ceremonies, speakers, performances, presentations, and focal moments.',
  },
];

function serviceHref(slug, isSubfolder) {
  return isSubfolder ? `${slug}.html` : `services/${slug}.html`;
}

function serviceCards(isIndex = false) {
  const cards = (isIndex ? services.slice(0, 8) : services).map((s, index) => `        <a href="${serviceHref(s.slug, false)}" class="service-card reveal delay-${(index % 6) + 1}">
          <span class="service-card-image"><img src="${s.image}" alt="${s.name}" loading="lazy" /></span>
          <span class="service-icon">${s.icon}</span>
          <h3 class="service-name">${s.name}</h3>
          <p class="service-desc">${s.desc}</p>
          <span class="service-link">View Details →</span>
        </a>`).join('\n');

  if (!isIndex) return cards;

  return `${cards}
        <a href="services.html" class="service-card reveal delay-3">
          <span class="service-card-image"><img src="https://images.unsplash.com/photo-1478146896982-b917fe9327f8?w=900&q=80" alt="More Broadway Signature services" loading="lazy" /></span>
          <span class="service-icon">✨</span>
          <h3 class="service-name">More Rentals & Experiences</h3>
          <p class="service-desc">Explore tents, tables, chairs, stages, photo booths, bounce houses, and more event essentials.</p>
          <span class="service-link">View All Services →</span>
        </a>`;
}

function nav(isSubfolder, active = '') {
  const root = isSubfolder ? '../' : '';
  const serviceItems = services.map(s => `          <li><a href="${serviceHref(s.slug, isSubfolder)}">${s.name}</a></li>`).join('\n');
  return `  <nav id="navbar" role="navigation" aria-label="Main navigation">
    <a href="${root}index.html${isSubfolder ? '' : '#hero'}" class="nav-logo">Broadway Signature</a>
    <ul class="nav-links" id="navLinks">
      <li class="nav-dropdown">
        <a href="${root}services.html" class="nav-dropdown-trigger${active === 'services' ? ' active' : ''}">Services <span class="nav-chevron" aria-hidden="true">▾</span></a>
        <ul class="nav-dropdown-menu">
${serviceItems}
          <li class="nav-dropdown-divider" aria-hidden="true"></li>
          <li><a href="${root}services.html" class="nav-dropdown-all">View All Services →</a></li>
        </ul>
      </li>
      <li><a href="${root}gallery.html"${active === 'gallery' ? ' class="active"' : ''}>Gallery</a></li>
      <li><a href="${root}faq.html"${active === 'faq' ? ' class="active"' : ''}>FAQ</a></li>
      <li><a href="${root}index.html#process">Process</a></li>
      <li><a href="${root}about.html"${active === 'about' ? ' class="active"' : ''}>About</a></li>
      <li><a href="${root}contact.html" class="nav-cta">Schedule a Consultation</a></li>
    </ul>
    <div class="nav-toggle" id="navToggle" aria-label="Open menu" role="button" tabindex="0">
      <span></span><span></span><span></span>
    </div>
  </nav>`;
}

function footer(isSubfolder) {
  const root = isSubfolder ? '../' : '';
  const featured = ['event-rentals', 'wedding-rentals', 'event-planning', 'food-vendors', 'mobile-carts', 'balloon-backdrops-event-decor', 'bounce-house-rentals'];
  return `  <footer id="footer" aria-label="Footer">
    <div class="footer-top">
      <div class="footer-brand">
        <span class="footer-logo-text">Broadway Signature</span>
        <span class="footer-tagline">Experiences L.L.C</span>
        <p>Luxury event rentals, planning, venue support, food vendors, and guest experiences across California.</p>
        <div class="social-links">
          <a href="#" class="social-link" aria-label="Instagram">📷</a>
          <a href="#" class="social-link" aria-label="Facebook">💬</a>
          <a href="#" class="social-link" aria-label="TikTok">🎵</a>
          <a href="#" class="social-link" aria-label="Pinterest">📌</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
${featured.map(slug => {
  const s = services.find(item => item.slug === slug);
  return `          <li><a href="${root}${serviceHref(slug, false)}">${s.name}</a></li>`;
}).join('\n')}
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="${root}services.html">All Services</a></li>
          <li><a href="${root}gallery.html">Gallery</a></li>
          <li><a href="${root}faq.html">FAQ</a></li>
          <li><a href="${root}about.html">About Us</a></li>
          <li><a href="${root}index.html#process">Our Process</a></li>
          <li><a href="${root}contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <div class="footer-contact-item">
          <span class="contact-icon">📞</span>
          <span class="contact-info">(323) 555-0198</span>
        </div>
        <div class="footer-contact-item">
          <span class="contact-icon">✉</span>
          <span class="contact-info">info@broadwaysignature.com</span>
        </div>
        <div class="footer-contact-item">
          <span class="contact-icon">📍</span>
          <span class="contact-info">Los Angeles, California 90028</span>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-copy">© 2025 Broadway Signature Experiences L.L.C. All rights reserved.</p>
      <div class="footer-legal">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>
  </footer>`;
}

function replaceBetween(content, start, end, replacement) {
  const startIndex = content.indexOf(start);
  if (startIndex === -1) return content;
  const endIndex = content.indexOf(end, startIndex);
  if (endIndex === -1) return content;
  return content.slice(0, startIndex) + replacement + content.slice(endIndex + end.length);
}

function replaceNav(content, nextMarker, isSubfolder, active) {
  const start = content.indexOf('  <nav id="navbar"');
  if (start === -1) return content;
  const end = content.indexOf(nextMarker, start);
  if (end === -1) return content;
  return content.slice(0, start) + nav(isSubfolder, active) + '\n\n' + content.slice(end);
}

function replaceFooter(content, isSubfolder) {
  const start = content.indexOf('  <footer id="footer"');
  if (start === -1) return content;
  let end = content.indexOf('\n\n  <button id="backTop"', start);
  if (end === -1) end = content.indexOf('\r\n\r\n  <button id="backTop"', start);
  if (end === -1) end = content.indexOf('\n\n  <!-- Back to Top Button -->', start);
  if (end === -1) end = content.indexOf('\r\n\r\n  <!-- Back to Top Button -->', start);
  if (end === -1) return content;
  return content.slice(0, start) + footer(isSubfolder) + content.slice(end);
}

function updateFile(rel, updater) {
  const file = path.join(ROOT, rel);
  let content = fs.readFileSync(file, 'utf8');
  const next = updater(content);
  if (next !== content) fs.writeFileSync(file, next);
}

function pageHead(title, desc) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | Broadway Signature Experiences</title>
  <meta name="description" content="${desc}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Lato:wght@300;400;700&family=Great+Vibes&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../css/subpages.css" />
</head>`;
}

function createServicePage(data) {
  const features = data.features.map(item => `<li>${item}</li>`).join('\n              ');
  const gallery = data.gallery.map((src, index) => `        <div class="gallery-item reveal delay-${index + 1}">
          <img src="${src}" alt="${data.name} example ${index + 1}" loading="lazy" />
        </div>`).join('\n');
  const why = data.why.map((item, index) => `        <div class="why-item reveal delay-${index + 1}">
          <div class="why-icon-wrap">${item.icon}</div>
          <h3 class="why-title">${item.title}</h3>
          <p class="why-desc">${item.desc}</p>
        </div>`).join('\n');

  return `${pageHead(data.name, data.desc)}
<body>

  <div id="loader" role="status" aria-label="Loading">
    <div class="loader-monogram"></div>
    <div class="loader-text">Broadway Signature Experiences</div>
  </div>

${nav(true, 'services')}

  <section class="page-hero" aria-label="${data.name}">
    <div class="page-hero-bg" style="background-image:url('${data.hero}')"></div>
    <div class="page-hero-overlay"></div>
    <div class="page-hero-content">
      <p class="breadcrumb reveal"><a href="../index.html">Home</a> · <a href="../services.html">Services</a> · ${data.name}</p>
      <span class="page-hero-icon reveal delay-1">${data.icon}</span>
      <h1 class="page-hero-title reveal delay-2">${data.title}<br /><em>${data.emphasis}</em></h1>
      <p class="page-hero-sub reveal delay-3">${data.summary}</p>
      <a href="../contact.html?service=${encodeURIComponent(data.name)}" class="btn-primary reveal delay-4">Request This Service</a>
    </div>
  </section>

  <section class="section service-detail" aria-label="${data.name} details">
    <div class="section-inner">
      <div class="service-detail-grid">
        <div class="service-detail-image reveal-left">
          <img src="${data.main}" alt="${data.name}" loading="lazy" />
        </div>
        <div class="service-detail-text">
          <span class="section-tag reveal">What We Provide</span>
          <h2 class="section-title reveal delay-1">${data.heading} <em>${data.headingEm}</em></h2>
          <p class="reveal delay-2">${data.body}</p>
          <ul class="feature-list reveal delay-3">
              ${features}
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="section service-gallery" aria-label="${data.name} gallery">
    <div class="section-inner">
      <header class="section-header">
        <span class="section-tag reveal">Visual Ideas</span>
        <h2 class="section-title reveal delay-1">More <em>Inspiration</em></h2>
        <div class="gold-line center reveal delay-2"><div class="diamond"></div></div>
      </header>
      <div class="gallery-grid">
${gallery}
      </div>
    </div>
  </section>

  <section class="section why-section" aria-label="Why choose Broadway Signature">
    <div class="section-inner">
      <div class="why-grid">
${why}
      </div>
    </div>
  </section>

  <section class="page-cta" aria-label="Schedule a consultation">
    <h2 class="reveal">Ready to Add <em>${data.name}?</em></h2>
    <p class="reveal delay-1">Tell us your date, city, guest count, and style. We will recommend the right package and vendor mix.</p>
    <div class="page-cta-buttons reveal delay-2">
      <a href="../contact.html?service=${encodeURIComponent(data.name)}" class="btn-primary">Get a Quote</a>
      <a href="../services.html" class="btn-outline">View All Services</a>
    </div>
  </section>

${footer(true)}

  <button id="backTop" aria-label="Back to top">↑</button>
  <script src="../js/subpages.js"></script>
</body>
</html>`;
}

const newPages = [
  {
    slug: 'food-vendors',
    name: 'Food Vendors',
    icon: '🍽️',
    title: 'Food Vendors',
    emphasis: 'Matched to Your Event',
    desc: 'Food vendor sourcing and coordination for California weddings, corporate events, and private parties.',
    summary: 'Caterers, chefs, food trucks, grazing tables, late-night bites, and dessert partners coordinated around your guest count, venue, and event flow.',
    hero: 'https://images.unsplash.com/photo-1555244162-803834055ca5?w=1600&q=80',
    main: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80',
    heading: 'Food That Fits',
    headingEm: 'the Celebration',
    body: 'We help you source and coordinate food vendors that match your event style instead of leaving you with a scattered list of options. From plated dinners to food trucks and dessert tables, we align the food experience with the floor plan, rentals, timing, and guest flow.',
    features: ['Caterer, chef, food truck, and dessert vendor recommendations', 'Vendor communication and arrival coordination', 'Menu direction based on event style and guest count', 'Service stations, buffet layouts, and rental needs reviewed', 'Tasting and quote guidance where available'],
    gallery: ['https://images.unsplash.com/photo-1555244162-803834055ca5?w=700&q=80', 'https://images.unsplash.com/photo-1543353071-10c8ba85a904?w=700&q=80', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80'],
    why: [
      { icon: '🍴', title: 'Vendor Fit', desc: 'We recommend food teams that suit the event format, venue limitations, and service style.' },
      { icon: '📋', title: 'Timeline Ready', desc: 'Food service is coordinated with speeches, photos, entertainment, and rentals.' },
      { icon: '✨', title: 'Styled Service', desc: 'Stations are planned to look intentional, not tucked into a forgotten corner.' },
    ],
  },
  {
    slug: 'mobile-carts',
    name: 'Mobile Coffee, Snack & Dessert Carts',
    icon: '☕',
    title: 'Mobile Coffee, Snack',
    emphasis: '& Dessert Carts',
    desc: 'Mobile coffee carts, snack carts, and dessert carts for California events.',
    summary: 'Bring guests a memorable service moment with espresso carts, snack carts, dessert carts, and late-night treat stations.',
    hero: 'https://images.unsplash.com/photo-1511081692775-05d0f180a065?w=1600&q=80',
    main: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80',
    heading: 'Small Stations,',
    headingEm: 'Big Guest Energy',
    body: 'Mobile carts add movement, delight, and easy hospitality to weddings, corporate events, showers, birthdays, and outdoor celebrations. We help match the right cart style to your crowd and place it where it improves the event flow.',
    features: ['Espresso and specialty coffee carts', 'Snack carts for sweet, salty, or late-night service', 'Dessert carts, mini pastries, and treat stations', 'Guest flow and power access reviewed before event day', 'Styling guidance to match your decor palette'],
    gallery: ['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&q=80', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700&q=80', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700&q=80'],
    why: [
      { icon: '☕', title: 'Guest Favorite', desc: 'Coffee and dessert carts are easy conversation starters and crowd-pleasers.' },
      { icon: '📍', title: 'Placed With Purpose', desc: 'We position carts to reduce congestion and support the event timeline.' },
      { icon: '🎨', title: 'Styled to Match', desc: 'Cart finishes and signage can coordinate with your decor and theme.' },
    ],
  },
  {
    slug: 'balloon-backdrops-event-decor',
    name: 'Balloon, Backdrops & Event Decor',
    icon: '🎈',
    title: 'Balloon, Backdrops',
    emphasis: '& Event Decor',
    desc: 'Combined balloon decor, backdrops, and event decor installations for California events.',
    summary: 'Balloon installations, floral walls, step-and-repeat moments, signage, props, and styled decor combined into one visual service.',
    hero: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1600&q=80',
    main: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=80',
    heading: 'One Decor Team',
    headingEm: 'for the Whole Look',
    body: 'Instead of treating balloons, backdrops, and decor as separate pieces, we design them together. That means your photo moments, entry points, dessert tables, and stage areas feel cohesive from the first guest photo to the final toast.',
    features: ['Organic balloon garlands, arches, and columns', 'Floral, greenery, shimmer, and custom panel backdrops', 'Custom signage, props, plinths, and themed vignettes', 'Photo-ready entry, dessert, stage, and lounge moments', 'Install, styling, and post-event removal'],
    gallery: ['https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=700&q=80', 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&q=80', 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=700&q=80'],
    why: [
      { icon: '🎈', title: 'Combined Service', desc: 'Balloons, backdrops, and decor are planned as one cohesive visual package.' },
      { icon: '📸', title: 'Photo Ready', desc: 'Installations are designed for guest photos, brand photos, and wedding portraits.' },
      { icon: '🛠️', title: 'Full Install', desc: 'Our team handles setup, styling, and removal so the venue is protected.' },
    ],
  },
  {
    slug: 'bounce-house-rentals',
    name: 'Bounce House Rentals',
    icon: '🏰',
    title: 'Bounce House',
    emphasis: 'Rentals',
    desc: 'Bounce house rentals and inflatable play features for family-friendly California events.',
    summary: 'Clean, party-ready bounce houses and inflatable play features for birthdays, family days, school events, and kid-friendly celebrations.',
    hero: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=1600&q=80',
    main: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=900&q=80',
    heading: 'Fun That Fits',
    headingEm: 'Your Layout',
    body: 'Bounce houses bring energy to family-focused celebrations, but they still need thoughtful planning. We help choose the right inflatable footprint, review setup space, and coordinate placement with tents, tables, food stations, and guest paths.',
    features: ['Bounce houses for birthdays, family parties, and outdoor events', 'Setup-area guidance for lawn, driveway, and venue spaces', 'Placement coordinated with tables, carts, and food service', 'Clean presentation for polished family celebrations', 'Add-on support for tents, seating, and shade'],
    gallery: ['https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=700&q=80', 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=700&q=80', 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=700&q=80'],
    why: [
      { icon: '🏰', title: 'Kid-Friendly Fun', desc: 'A high-energy feature that keeps younger guests engaged throughout the event.' },
      { icon: '📐', title: 'Layout Aware', desc: 'We consider space, access, power, and guest flow before confirming placement.' },
      { icon: '☀️', title: 'Party Complete', desc: 'Pair bounce houses with tents, tables, snack carts, and photo areas.' },
    ],
  },
];

for (const page of newPages) {
  fs.writeFileSync(path.join(ROOT, 'services', `${page.slug}.html`), createServicePage(page));
}

['index.html', 'services.html', 'about.html', 'contact.html', 'faq.html', 'gallery.html'].forEach(rel => {
  updateFile(rel, content => {
    const active = rel === 'services.html' ? 'services' : rel.replace('.html', '');
    let next = replaceNav(content, rel === 'index.html' ? '  <!-- ===== HERO ===== -->' : '  <section', false, active);
    next = replaceFooter(next, false);
    return next;
  });
});

for (const file of fs.readdirSync(path.join(ROOT, 'services')).filter(file => file.endsWith('.html'))) {
  updateFile(path.join('services', file), content => {
    let next = replaceNav(content, '  <!-- HERO SECTION -->', true, 'services');
    if (next === content) next = replaceNav(content, '  <section', true, 'services');
    next = replaceFooter(next, true);
    return next;
  });
}

updateFile('services.html', content => {
  let next = content.replace(/      <div class="services-grid">[\s\S]*?      <\/div>\s*    <\/div>\s*  <\/section>\s*\n\s*<section class="page-cta"/, `      <div class="services-grid">\n${serviceCards(false)}\n      </div>\n    </div>\n  </section>\n\n  <section class="page-cta"`);
  next = next.replace('From the grandest dÃ©cor to the finest details â€” a complete suite of luxury event rental and experience services across California.', 'From rentals and decor to venues, food vendors, and guest experiences - a complete event service menu across California.');
  next = next.replace('Select a service below to learn more about our offerings, view galleries, and book your California event with Broadway Signature Experiences.', 'Choose a service below, browse the photos, and tell us what you want to build. We will help match the rentals, vendors, venue, and details.');
  return next;
});

updateFile('index.html', content => {
  let next = content.replace(/      <div class="services-grid">[\s\S]*?      <\/div>\s*    <\/div>\s*  <\/section>\s*\n\s*<!-- ===== EVENT TYPES ===== -->/, `      <div class="services-grid">\n${serviceCards(true)}\n      </div>\n    </div>\n  </section>\n\n  <!-- ===== EVENT TYPES ===== -->`);
  next = next.replace('Photo booths, mobile bars, DJ services, balloon decor, and entertainment that elevates the experience.', 'Photo booths, food vendors, coffee carts, dessert carts, decor, and guest experiences that make the event feel complete.');
  return next;
});

updateFile(path.join('services', 'event-planning.html'), content => {
  let next = content.replace(
    /<p class="page-hero-sub reveal delay-3">Planning an event is a significant undertaking\.[\s\S]*?<\/p>/,
    '<p class="page-hero-sub reveal delay-3">Planning an event is a significant undertaking. We help manage the moving pieces - venue sourcing, vendors, rentals, decor, food, timelines, and event-day execution - so the whole experience feels cohesive.</p>'
  );
  next = next.replace(
    '<li>Differentiates your experience as a complete structural planning partner</li>',
    '<li>Differentiates your experience as a complete structural planning partner</li>\n            <li>Dream venue sourcing and booking support for weddings and special events</li>'
  );
  next = next.replace(
    /<h3 style="color: var\(--gold\); font-size: 22px; margin-bottom: 12px; font-family: 'Playfair Display', serif;">[\s\S]*?Wedding Planning<\/h3>\s*<p style="font-size: 15px; line-height: 1\.7; flex-grow: 1; margin-bottom: 20px;">[\s\S]*?<\/p>\s*<a href="wedding-planning\.html"[\s\S]*?<\/a>/,
    '<h3 style="color: var(--gold); font-size: 22px; margin-bottom: 12px; font-family: \'Playfair Display\', serif;">💍 Wedding Rentals &amp; Planning</h3>\n          <p style="font-size: 15px; line-height: 1.7; flex-grow: 1; margin-bottom: 20px;">Wedding planning support combined with rentals, decor, food vendors, and dream venue booking.</p>\n          <a href="wedding-rentals.html" style="color: var(--gold); text-decoration: none; font-weight: 700; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Explore Wedding Services →</a>'
  );
  next = next.replace(
    /<h3 style="color: var\(--gold\); font-size: 22px; margin-bottom: 12px; font-family: 'Playfair Display', serif;">[\s\S]*?Corporate Event Planning<\/h3>\s*<p style="font-size: 15px; line-height: 1\.7; flex-grow: 1; margin-bottom: 20px;">[\s\S]*?<\/p>\s*<a href="corporate-event-planning\.html"[\s\S]*?<\/a>/,
    '<h3 style="color: var(--gold); font-size: 22px; margin-bottom: 12px; font-family: \'Playfair Display\', serif;">💼 Corporate Event Support</h3>\n          <p style="font-size: 15px; line-height: 1.7; flex-grow: 1; margin-bottom: 20px;">Production support, rentals, food vendors, staging, layouts, and brand-ready event coordination.</p>\n          <a href="corporate-events.html" style="color: var(--gold); text-decoration: none; font-weight: 700; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Explore Corporate Events →</a>'
  );
  next = next.replace(
    /<h3 style="color: var\(--gold\); font-size: 22px; margin-bottom: 12px; font-family: 'Playfair Display', serif;">[\s\S]*?Party Planning<\/h3>\s*<p style="font-size: 15px; line-height: 1\.7; flex-grow: 1; margin-bottom: 20px;">[\s\S]*?<\/p>\s*<a href="party-planning\.html"[\s\S]*?<\/a>/,
    '<h3 style="color: var(--gold); font-size: 22px; margin-bottom: 12px; font-family: \'Playfair Display\', serif;">🎉 Private Event Support</h3>\n          <p style="font-size: 15px; line-height: 1.7; flex-grow: 1; margin-bottom: 20px;">Birthdays, showers, quinceaneras, graduations, and milestone events supported with rentals, decor, food, and timelines.</p>\n          <a href="private-parties.html" style="color: var(--gold); text-decoration: none; font-weight: 700; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Explore Private Parties →</a>'
  );
  return next;
});

for (const file of fs.readdirSync(path.join(ROOT, 'services')).filter(file => file.endsWith('.html'))) {
  updateFile(path.join('services', file), content => content
    .replace(/href="wedding-planning\.html"/g, 'href="wedding-rentals.html"')
    .replace(/href="corporate-event-planning\.html"/g, 'href="corporate-events.html"')
    .replace(/href="party-planning\.html"/g, 'href="private-parties.html"')
    .replace(/href="mobile-bar-services\.html"/g, 'href="mobile-carts.html"')
    .replace(/href="dj-services\.html"/g, 'href="stage-rentals.html"')
    .replace(/href="balloon-decor\.html"/g, 'href="balloon-backdrops-event-decor.html"')
    .replace(/href="backdrops-event-decor\.html"/g, 'href="balloon-backdrops-event-decor.html"')
    .replace(/Mobile Bar Services/g, 'Mobile Coffee, Snack & Dessert Carts')
    .replace(/Mobile Bar/g, 'Mobile Carts')
    .replace(/DJ Services/g, 'Stage & Sound Support')
    .replace(/DJ &amp; Audio Services/g, 'Stage &amp; Sound Support')
    .replace(/Corporate Event Planning/g, 'Corporate Event Support')
    .replace(/Party Planning/g, 'Private Event Support')
    .replace(/Wedding Planning/g, 'Wedding Rentals & Planning')
    .replace(/Balloon Décor/g, 'Balloon, Backdrops & Event Decor')
    .replace(/Balloon Decor/g, 'Balloon, Backdrops & Event Decor')
    .replace(/Backdrops &amp; Event Décor/g, 'Balloon, Backdrops &amp; Event Decor')
    .replace(/Backdrops &amp; Decor/g, 'Balloon, Backdrops &amp; Event Decor')
  );
}
