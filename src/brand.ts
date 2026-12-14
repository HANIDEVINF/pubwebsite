// Single source of truth for the company identity. Change NAME here and it updates everywhere.
export const SITE_URL = 'https://dzynapse.vercel.app'; // change when you attach your own domain (also update index.html, robots.txt, sitemap.xml)
export const BRAND = { NAME: 'DZYNAPSE', TAGLINE: 'Intelligent Systems', TAG_FR: 'Systèmes Intelligents', TAG_AR: 'أنظمة ذكية' };

// Contact details shown in the Contact section. Edit here.
// Use professional domain emails (e.g., @dzynapse.com) instead of Gmail for credibility.
export const CONTACT = {
  marketing: { email: 'meriem@dzynapse.com', phone: '0540229185' },
  dev: { email: 'hani@dzynapse.com', phone: '0541894743' },
};
// Optional: your ANAE registration number. Leave '' to hide it.
export const LEGAL = { anaeNumber: '' };
export const intl = (p: string) => '213' + p.replace(/^0/, '');
export const prettyPhone = (p: string) => p.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');

// Your demo sites are public on Vercel: the portfolio uses reliable local previews and opens the live site on click.
// Set to false to hide live links and show "Request a private demo" instead.
export const SHOW_LIVE_LINKS = true;

// Every booking request from the website is emailed here.
export const BOOKING_EMAIL = 'bookings@dzynapse.com';
