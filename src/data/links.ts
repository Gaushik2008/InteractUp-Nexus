// Only links supplied by the user/official site. Verify before launch (see docs/QA_CHECKLIST.md).
export const LINKS = {
  whatsappCommunity: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappContact: 'https://wa.me/918383848516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  pitchDeckForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  mindNutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7',
  officialSite: 'https://interactup.in/',
} as const
export type Status = 'CONFIRMED' | 'PARTIALLY VERIFIED' | 'PENDING' | 'HISTORICAL' | 'RESTRICTED'
