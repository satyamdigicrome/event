/**
 * Apply Broadway Signature Website Brief changes sitewide.
 * Run: node scripts/apply-brief.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

const ICONS = {
  event: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 8h16M4 12h16M4 16h10"/><circle cx="18" cy="16" r="2"/></svg></span>',
  wedding: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="4"/><circle cx="15" cy="15" r="4"/><path d="M9 13l6-6"/></svg></span>',
  planning: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h6"/></svg></span>',
  corporate: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg></span>',
  party: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4"/><path d="M7 4h10l1 7H6l1-7z"/><path d="M5 11h14l-1 6H6l-1-6z"/></svg></span>',
  food: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 3v8a4 4 0 008 0V3"/><path d="M12 3v8a4 4 0 008 0V3"/><path d="M4 14v7M12 14v7M20 14v7"/></svg></span>',
  coffee: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 8h12v6a4 4 0 01-4 4H8a4 4 0 01-4-4V8z"/><path d="M18 10h1a3 3 0 010 6h-1"/></svg></span>',
  decor: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 16l-4.9 2.2.9-5.5-4-3.9 5.5-.8L12 3z"/></svg></span>',
  bounce: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 14a8 8 0 0116 0"/><path d="M8 14v4M16 14v4"/><path d="M6 18h12"/></svg></span>',
  tent: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 20L12 4l8 16H4z"/><path d="M12 4v16"/></svg></span>',
  chair: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 10h10v6H7z"/><path d="M9 16v4M15 16v4"/><path d="M6 10V7a2 2 0 012-2h8a2 2 0 012 2v3"/></svg></span>',
  photo: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h16v12H4z"/><circle cx="12" cy="13" r="3"/><path d="M8 7l2-2h4l2 2"/></svg></span>',
  stage: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 18h16"/><path d="M6 18V8l6-4 6 4v10"/><path d="M10 12h4"/></svg></span>',
  chat: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21 15a4 4 0 01-4 4H8l-5 3V7a4 4 0 014-4h10a4 4 0 014 4v8z"/></svg></span>',
  handshake: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 11l3 3 4-4 3 3"/><path d="M4 14l2-2M20 14l-2-2"/><path d="M8 8l2-2M16 8l-2-2"/></svg></span>',
  sparkle: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z"/></svg></span>',
  award: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5"/><path d="M8 14l-2 7 6-3 6 3-2-7"/></svg></span>',
  truck: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7V10z"/><circle cx="7" cy="17" r="2"/><circle cx="18" cy="17" r="2"/></svg></span>',
  star: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2l2.8 6.8L22 9.2l-5 4.6 1.6 6.8L12 17.8 5.4 20.6 7 13.8 2 9.2l7.2-.4L12 2z"/></svg></span>',
  check: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 6"/></svg></span>',
  phone: '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4h4l2 5-2.5 1.5a11 11 0 005 5L16 13l5 2v4a2 2 0 01-2 2A16 16 0 014 6a2 2 0 012-2z"/></svg></span>',
  mail: '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></span>',
  map: '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></span>',
  clock: '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>',
  globe: '<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg></span>',
  building: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 21h18M6 21V7l6-4 6 4v14"/><path d="M9 21v-6h6v6"/></svg></span>',
  umbrella: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 018 8H4a8 8 0 018-8z"/><path d="M12 12v8"/></svg></span>',
  lounge: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h16v5H4z"/><path d="M6 17v3M18 17v3"/><path d="M5 12V9a2 2 0 012-2h10a2 2 0 012 2v3"/></svg></span>',
  shield: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z"/></svg></span>',
  music: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="7" cy="18" r="3"/><circle cx="19" cy="16" r="3"/></svg></span>',
  film: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M11 5v14M15 5v14M19 5v14"/></svg></span>',
  calendar: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg></span>',
  fleur: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 3z"/></svg></span>',
  frame: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="1"/><rect x="8" y="8" width="8" height="8"/></svg></span>',
  tools: '<span class="icon icon--lg" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.1-2.1 2.5-2.5z"/></svg></span>',
  instagram: '<span class="icon icon--fill" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.75"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></span>',
  facebook: '<span class="icon icon--fill" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14 8h3V5h-3c-2.8 0-5 2.2-5 5v2H7v3h4v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z"/></svg></span>',
  tiktok: '<span class="icon icon--fill" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14 5c.5 2.2 2.2 4 4.5 4.3v3.4c-1.6 0-3.1-.5-4.3-1.4v6.7a5.5 5.5 0 11-5.5-5.5c.3 0 .6 0 .9.1v3.5a2 2 0 102-2V5h2.4z"/></svg></span>',
  pinterest: '<span class="icon icon--fill" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 00-3.2 17.4c-.1-.8-.2-2 .4-2.9.2-.3 1.2-5 1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.2-2.4 3.2-5.3 0-2.2-1.5-3.8-4.1-3.8-3 0-4.8 2.2-4.8 4.7 0 .9.3 1.5.8 2-.1.2-.3.9-.3 1.1 0 .1 0 .2-.1.3-.3.1-.8.3-1 .4-.3.1-.5 0-.7-.2-1-1.2-1.5-2.7-1.5-4.4 0-3.4 2.8-7.4 8.4-7.4 4.5 0 7.5 3.3 7.5 6.8 0 4.6-2.6 8.1-6.3 8.1-1.2 0-2.4-.7-2.8-1.5l-.8 2.9c-.3 1-.9 2.3-1.3 3.1A9 9 0 1012 3z"/></svg></span>',
};

const EMOJI_MAP = {
  '🎪': ICONS.event,
  '💍': ICONS.wedding,
  '📋': ICONS.planning,
  '🏢': ICONS.corporate,
  '🥂': ICONS.party,
  '🍽️': ICONS.food,
  '☕': ICONS.coffee,
  '🎈': ICONS.decor,
  '✨': ICONS.sparkle,
  '🏰': ICONS.bounce,
  '⛺': ICONS.tent,
  '🪑': ICONS.chair,
  '📸': ICONS.photo,
  '🎭': ICONS.stage,
  '💬': ICONS.chat,
  '🤝': ICONS.handshake,
  '🏆': ICONS.award,
  '🚛': ICONS.truck,
  '🌟': ICONS.star,
  '✓': ICONS.check,
  '📞': ICONS.phone,
  '✉': ICONS.mail,
  '📍': ICONS.map,
  '🕐': ICONS.clock,
  '🌴': ICONS.globe,
  '🍴': ICONS.food,
  '📐': ICONS.planning,
  '☀️': ICONS.star,
  '🏛️': ICONS.building,
  '⏱️': ICONS.clock,
  '⛱️': ICONS.umbrella,
  '🛋️': ICONS.lounge,
  '🛡️': ICONS.shield,
  '🎵': ICONS.music,
  '🎞️': ICONS.film,
  '🗓️': ICONS.calendar,
  '⚜️': ICONS.fleur,
  '🖼️': ICONS.frame,
  '🛠️': ICONS.tools,
};

const SOCIAL_MAP = {
  'aria-label="Instagram">📷': `aria-label="Instagram">${ICONS.instagram}`,
  'aria-label="Facebook">💬': `aria-label="Facebook">${ICONS.facebook}`,
  'aria-label="TikTok">🎵': `aria-label="TikTok">${ICONS.tiktok}`,
  'aria-label="Pinterest">📌': `aria-label="Pinterest">${ICONS.pinterest}`,
};

function logoPath(isSubfolder) {
  return isSubfolder ? '../assets/logo.PNG' : 'assets/logo.PNG';
}

function buildNavLogo(href, isSubfolder) {
  return `<a href="${href}" class="nav-logo"><img src="${logoPath(isSubfolder)}" alt="Broadway Signature Experiences" class="nav-logo-img" /></a>`;
}

function buildFooterBrand(isSubfolder) {
  const root = isSubfolder ? '../' : '';
  return `      <div class="footer-brand">
        <img src="${logoPath(isSubfolder)}" alt="Broadway Signature Experiences" class="footer-logo-img" />
        <span class="footer-tagline">Experiences L.L.C</span>
        <p>Luxury event rentals, planning, venue support, food vendors, and guest experiences across California.</p>
        <div class="social-links">
          <a href="#" class="social-link" aria-label="Instagram">${ICONS.instagram}</a>
          <a href="#" class="social-link" aria-label="Facebook">${ICONS.facebook}</a>
          <a href="#" class="social-link" aria-label="TikTok">${ICONS.tiktok}</a>
          <a href="#" class="social-link" aria-label="Pinterest">${ICONS.pinterest}</a>
        </div>
      </div>`;
}

function buildFooterContact(isSubfolder) {
  const root = isSubfolder ? '../' : '';
  return `      <div class="footer-col">
        <h4>Contact</h4>
        <div class="footer-contact-item">
          ${ICONS.phone}
          <span class="contact-info"><a href="tel:+13235550198">(323) 555-0198</a></span>
        </div>
        <div class="footer-contact-item">
          ${ICONS.mail}
          <span class="contact-info"><a href="mailto:info@broadwaysignature.com">info@broadwaysignature.com</a></span>
        </div>
        <div class="footer-contact-item">
          ${ICONS.map}
          <span class="contact-info">Los Angeles, California 90028</span>
        </div>
      </div>`;
}

const EXTRA_EMOJI = {
  '💒': ICONS.wedding, '🌸': ICONS.decor, '🍸': ICONS.party, '💃': ICONS.party,
  '👑': ICONS.award, '🎂': ICONS.party, '🎉': ICONS.party, '🎓': ICONS.planning,
  '🎤': ICONS.stage, '🎨': ICONS.frame, '🏡': ICONS.corporate, '👤': ICONS.chat,
  '👶': ICONS.party, '👻': ICONS.party, '💖': ICONS.wedding, '💝': ICONS.sparkle,
  '💼': ICONS.corporate, '📈': ICONS.planning, '📊': ICONS.planning, '📱': ICONS.phone,
  '🔄': ICONS.planning, '🔒': ICONS.shield, '🚀': ICONS.star, '🚚': ICONS.truck,
  '🪞': ICONS.frame, '🪵': ICONS.tent, '🌲': ICONS.decor, '🌾': ICONS.food,
  '🎄': ICONS.decor, '💳': ICONS.planning, '💛': ICONS.sparkle, '🖤': ICONS.sparkle,
  '😌': ICONS.chat, '♿': ICONS.planning, '⚡': ICONS.sparkle,
};

function replaceEmojis(content) {
  let next = content;
  const allMap = { ...EMOJI_MAP, ...EXTRA_EMOJI };
  for (const [emoji, icon] of Object.entries(allMap)) {
    next = next.split(emoji).join(icon);
  }
  for (const [pattern, replacement] of Object.entries(SOCIAL_MAP)) {
    next = next.split(pattern).join(replacement);
  }
  // Fallback: replace any remaining pictographs except review stars (★)
  next = next.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}]/gu, (match) => {
    if (match === '★' || match === '◆') return match;
    return allMap[match] || ICONS.sparkle;
  });
  return next;
}

function addIconsCssLink(content, isSubfolder) {
  const href = isSubfolder ? '../css/icons.css' : 'css/icons.css';
  const link = `<link rel="stylesheet" href="${href}" />`;
  if (content.includes('icons.css')) return content;
  return content.replace('</head>', `  ${link}\n</head>`);
}

function updateCopyright(content, isSubfolder) {
  const root = isSubfolder ? '../' : '';
  return content
    .replace(/© 2025 Broadway/g, '© 2026 Broadway')
    .replace(/href="#">Privacy Policy/g, `href="${root}privacy-policy.html">Privacy Policy`)
    .replace(/href="#">Terms of Service/g, `href="${root}terms-of-service.html">Terms of Service`);
}

function updateMetaTitles(content, rel) {
  const suffix = ' | Broadway Signature Experiences — Los Angeles Event Rentals';
  const map = {
    'index.html': 'Broadway Signature Experiences — Los Angeles Event Rentals & Planning',
    'services.html': `Our Services${suffix}`,
    'about.html': `About Us${suffix}`,
    'contact.html': `Contact & Consultation${suffix}`,
    'faq.html': `FAQ${suffix}`,
    'gallery.html': `Event Gallery${suffix}`,
    'privacy-policy.html': `Privacy Policy${suffix}`,
    'terms-of-service.html': `Terms of Service${suffix}`,
  };
  if (map[rel]) {
    content = content.replace(/<title>[^<]*<\/title>/, `<title>${map[rel]}</title>`);
  }
  if (rel.startsWith('services/')) {
    const name = content.match(/<h1 class="page-hero-title[^"]*">([^<]+)/);
    if (name) {
      const clean = name[1].replace(/<br\s*\/?>/gi, ' ').replace(/<em>[^<]*<\/em>/gi, '').trim();
      content = content.replace(/<title>[^<]*<\/title>/, `<title>${clean}${suffix}</title>`);
    }
  }
  return content;
}

function updateNavLogo(content, isSubfolder) {
  const href = isSubfolder ? '../index.html' : 'index.html#hero';
  const logo = buildNavLogo(href, isSubfolder);
  return content.replace(
    /<a href="[^"]*" class="nav-logo">[^<]*<\/a>/,
    logo
  );
}

function updateFooter(content, isSubfolder) {
  let next = content.replace(
    /<div class="footer-brand">[\s\S]*?<\/div>\s*<div class="footer-col">\s*<h4>Services<\/h4>/,
    `${buildFooterBrand(isSubfolder)}\n      <div class="footer-col">\n        <h4>Services</h4>`
  );
  if (next.includes('footer-contact-item')) {
    next = next.replace(
      /<div class="footer-col">\s*<h4>Contact<\/h4>[\s\S]*?<\/div>\s*<\/div>\s*<div class="footer-bottom">/,
      `${buildFooterContact(isSubfolder)}\n    </div>\n    <div class="footer-bottom">`
    );
  }
  return next;
}

function processFile(rel) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) return;
  const isSubfolder = rel.startsWith('services/');
  let content = fs.readFileSync(file, 'utf8');
  content = addIconsCssLink(content, isSubfolder);
  content = replaceEmojis(content);
  content = updateCopyright(content, isSubfolder);
  content = updateMetaTitles(content, rel);
  content = updateNavLogo(content, isSubfolder);
  if (content.includes('footer-brand')) {
    content = updateFooter(content, isSubfolder);
  }
  fs.writeFileSync(file, content);
  console.log('Updated', rel);
}

const files = [
  'index.html', 'services.html', 'about.html', 'contact.html', 'faq.html', 'gallery.html',
  'privacy-policy.html', 'terms-of-service.html',
  ...fs.readdirSync(path.join(ROOT, 'services')).filter(f => f.endsWith('.html')).map(f => `services/${f}`),
];

files.forEach(processFile);
console.log('Done.');
