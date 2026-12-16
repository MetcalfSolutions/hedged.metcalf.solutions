/* Site configuration for hedged.metcalf.solutions
 * Flip launch flags on Jan 19 (Paperback) and Jan 26 (Kindle) to activate live Amazon links.
 * Paste the verbatim KDP blurb paragraphs into blurbParagraphs when ready (never edited).
 */
window.HEDGED_SITE_CONFIG = {
  authorSiteUrl: 'https://jamie.metcalf.solutions',
  // Base64-split contact address to keep plaintext email out of static HTML/JS
  contactParts: ['amFtaWU=', 'bWV0Y2FsZi5zb2x1dGlvbnM='],
  launch: {
    paperbackLive: false,
    paperbackUrl: '',
    kindleLive: false,
    kindleUrl: '',
    // Flip to true during launch week (or automatically activates when paperbackLive is true)
    launchWeekCallout: false
  },
  // Paste verbatim KDP blurb paragraphs here as strings when ready
  blurbParagraphs: [],
  // Approved ARC signup Google Form (clear after ARC window closes Jan 17, 2027)
  arcPageUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdh2MUog9xlU0yfjQCtxgXIN8dmKhYPjsYYCAMTqF0-lhiT2g/viewform',
  // MailerLite Hedged Book 2 Waitlist form (Account 2867876, Form 206879483607648013)
  mailerLiteActionUrl: 'https://assets.mailerlite.com/jsonp/2867876/forms/206879483607648013/subscribe'
};
