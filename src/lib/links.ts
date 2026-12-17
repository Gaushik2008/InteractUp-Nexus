/** Every external destination used by the site. Sources: user-supplied reference list + official homepage audit. */
export const LINKS = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappContact: 'https://wa.me/918383848516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  startupForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  mindNutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7',
  officialSite: 'https://interactup.in/',
  officialImmersion: 'https://interactup.in/immersion.html',
  officialBooth: 'https://interactup.in/booth',
} as const

const PHONE = '918383848516'

/** Prefilled WhatsApp message to the official InteractUp contact number. Nothing is sent until the user confirms in WhatsApp. */
export const waLink = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`
