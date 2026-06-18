/**
 * Shared nav + footer builders for Broadway Signature site.
 * Keep this service list aligned with the public services page.
 */
const SERVICES = [
  { slug: 'event-rentals', name: 'Event Rentals' },
  { slug: 'wedding-rentals', name: 'Wedding Rentals & Planning' },
  { slug: 'event-planning', name: 'Event Planning' },
  { slug: 'corporate-events', name: 'Corporate Events' },
  { slug: 'private-parties', name: 'Private Parties' },
  { slug: 'food-vendors', name: 'Food Vendors' },
  { slug: 'mobile-carts', name: 'Mobile Coffee, Snack & Dessert Carts' },
  { slug: 'balloon-backdrops-event-decor', name: 'Balloon, Backdrops & Event Decor' },
  { slug: 'bounce-house-rentals', name: 'Bounce House Rentals' },
  { slug: 'tent-rentals', name: 'Tent Rentals' },
  { slug: 'table-chair-rentals', name: 'Table & Chair Rentals' },
  { slug: 'photo-booth-rentals', name: 'Photo Booth Rentals' },
  { slug: 'stage-rentals', name: 'Stage Rentals' },
];

function buildNav(isSubfolder, active) {
  const root = isSubfolder ? '../' : '';
  const link = (slug) => isSubfolder ? `${slug}.html` : `services/${slug}.html`;
  const servicesActive = active === 'services' ? ' active' : '';
  const serviceItems = SERVICES.map(s =>
    `          <li><a href="${link(s.slug)}">${s.name}</a></li>`
  ).join('\n');

  return `  <nav id="navbar" role="navigation" aria-label="Main navigation">
    <a href="${root}index.html" class="nav-logo">Broadway Signature</a>
    <ul class="nav-links" id="navLinks">
      <li class="nav-dropdown">
        <a href="${root}services.html" class="nav-dropdown-trigger${servicesActive}">Services <span class="nav-chevron" aria-hidden="true">▾</span></a>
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

function buildFooter(isSubfolder) {
  const root = isSubfolder ? '../' : '';
  const link = (slug) => isSubfolder ? `${slug}.html` : `services/${slug}.html`;
  const featured = SERVICES.slice(0, 7).map(s =>
    `          <li><a href="${link(s.slug)}">${s.name}</a></li>`
  ).join('\n');

  return `  <footer id="footer" aria-label="Footer">
    <div class="footer-top">
      <div class="footer-brand">
        <span class="footer-logo-text">Broadway Signature</span>
        <span class="footer-tagline">Experiences L.L.C</span>
        <p>Luxury event rentals, planning, venue support, food vendors, and guest experiences across California.</p>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
${featured}
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="${root}services.html">All Services</a></li>
          <li><a href="${root}gallery.html">Gallery</a></li>
          <li><a href="${root}faq.html">FAQ</a></li>
          <li><a href="${root}about.html">About Us</a></li>
          <li><a href="${root}contact.html">Contact</a></li>
        </ul>
      </div>
    </div>
  </footer>`;
}

module.exports = { buildNav, buildFooter, SERVICES };
