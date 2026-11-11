// Single source of truth for the company identity. Change NAME here and it updates everywhere.
export const BRAND = { NAME: 'AXONIQ', TAGLINE: 'Intelligent Systems', TAG_FR: 'Systèmes Intelligents', TAG_AR: 'أنظمة ذكية' };

// Contact details shown in the Contact section. Edit here.
export const CONTACT = {
  marketing: { email: 'louriachi.meriem.1@gmail.com', phone: '0540229185' },
  dev: { email: 'hanighena4@gmail.com', phone: '0541894743' },
};
// Optional: your ANAE registration number. Leave '' to hide it.
export const LEGAL = { anaeNumber: '' };
export const intl = (p: string) => '213' + p.replace(/^0/, '');
export const prettyPhone = (p: string) => p.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
