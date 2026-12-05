/** Short concept notices shown in the footer dialogs. Replace with real policies before launch. */
export type LegalDoc = { id: 'privacy' | 'terms'; title: string; body: string[] }

export const legalDocs: LegalDoc[] = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    body: [
      'ETHER is a design concept presented as a portfolio website. This site has no accounts, no sign-up forms, no analytics and no advertising trackers.',
      'Nothing you do on this page — including the breathing exercise — is stored, sent or shared. The exercise runs entirely in your browser.',
      'The General Sans typeface is loaded from Fontshare, which may receive standard technical information (such as your IP address) when your browser requests it.',
      'A full privacy policy would be published here before any real product launch.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    body: [
      'This website is a non-commercial concept. The products, memberships and prices shown are illustrative and are not offered for sale.',
      'ETHER content is intended for general wellbeing only. It is not medical, psychological or therapeutic advice, and is not a substitute for professional care.',
      'If you need support, please contact a qualified healthcare professional, or your local emergency services if you are in crisis.',
      'Full terms of service would be published here before any real product launch.',
    ],
  },
]
