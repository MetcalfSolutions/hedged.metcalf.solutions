/* Site configuration for hedged.metcalf.solutions
 * Flip launch flags on Jan 19 (Paperback) and Jan 26 (Kindle) to activate live Amazon links.
 * Paste the verbatim KDP blurb paragraphs into blurbParagraphs when ready (never edited).
 */
window.HEDGED_SITE_CONFIG = {
  authorSiteUrl: 'https://jamie.metcalf.solutions',
  contactEmail: 'jamie@metcalf.solutions',
  launch: {
    paperbackLive: false,
    paperbackUrl: '',
    kindleLive: false,
    kindleUrl: ''
  },
  // Paste verbatim KDP blurb paragraphs here as strings when ready
  blurbParagraphs: [],
  // Approved ARC signup page URL (falls back to mailto:jamie@metcalf.solutions if empty)
  arcPageUrl: '',
  // MailerLite Hedged Book 2 Waitlist form (Account 2867876, Form 206879483607648013)
  mailerLiteActionUrl: 'https://assets.mailerlite.com/jsonp/2867876/forms/206879483607648013/subscribe'
};
