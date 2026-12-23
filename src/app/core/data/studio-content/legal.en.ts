/* src/app/core/data/studio-content/legal.en.ts */
import { environment } from '../../../../environments/environment';
import type { StudioContent } from '../../models/studio.models';

/**
 * Englische Inhalte für rechtliche Seiten.
 */
export const EN_LEGAL_CONTENT: Pick<StudioContent, 'legal'> = {
  legal: {
    noticeSeo: {
      title: 'Legal Notice | Design. Code. Repeat.',
      description: 'Legal notice for Design. Code. Repeat.',
      keywords: ['legal notice'],
    },
    privacySeo: {
      title: 'Privacy | Design. Code. Repeat.',
      description: 'Privacy information for the Design. Code. Repeat. website, contact form and optional website audit.',
      keywords: ['privacy'],
    },
    noticeTitle: 'Legal Notice',
    noticeSections: [
      {
        title: 'Information according to § 5 DDG',
        lines: [
          'Design. Code. Repeat.',
          'Benjamin Bennewitz',
          'c/o',
          'Linzer Straße 45',
          '53604 Bad Honnef',
          'Germany',
        ],
      },
      {
        title: 'Contact',
        lines: [
          'Email: kontakt@design-code-repeat.de',
          'Phone: +49 162 9038166',
          'Additional fast contact option: contact form in the contact section',
        ],
      },
      {
        title: 'Liability for content and links',
        lines: [
          'The content of this website is prepared with care. No liability is assumed for external links; their respective operators are solely responsible for their content.',
        ],
      },
    ],
    privacyTitle: 'Privacy',
    privacySections: [
      {
        title: 'Controller',
        paragraphs: [
          'The controller responsible for processing personal data is Benjamin Bennewitz, Design. Code. Repeat., c/o Linzer Straße 45, 53604 Bad Honnef, Germany. Contact: kontakt@design-code-repeat.de, phone: +49 162 9038166.',
        ],
      },
      {
        title: 'Principles and legal bases',
        paragraphs: [
          'No analytics, marketing or tracking profiles are created. Personal data is processed only where necessary for the technical operation and security of the website or to handle contact initiated by you.',
          'Inquiries relating to potential or existing services are processed under Art. 6(1)(b) GDPR for pre-contractual measures or contractual communication. Processing required for secure and stable technical operation is based on Art. 6(1)(f) GDPR and the legitimate interest in operating a secure and functional website and infrastructure.',
        ],
      },
      {
        title: 'Contact form and Infrastructure API',
        paragraphs: [
          'When you use the contact form, your name, email address, optional company/organization, selected topic and message are processed to handle your inquiry. Company and topic are used to classify the inquiry and are integrated into the message before transmission. Only name, email address, message and the technical honeypot field are sent to the central same-origin Infrastructure API.',
          'Before submission, /api/csrf/ establishes the technically necessary CSRF protection. The server sets a Secure, HttpOnly and SameSite=Lax cookie and returns a CSRF token for the following request. The API also uses server-side validation, honeypot protection and rate limiting. These mechanisms are used exclusively for security and abuse prevention.',
          'Successful inquiries are delivered through the self-managed server and mail infrastructure to kontakt@design-code-repeat.de. The information is not used for advertising, newsletters or profiling.',
        ],
      },
      {
        title: 'Website audit using Google PageSpeed Insights',
        paragraphs: [
          'If you expressly start the optional website audit, the public page URL you enter will be submitted to Google PageSpeed Insights for a Lighthouse analysis. Google may process additional technical data in connection with the service. Do not submit secret links, credentials or confidential URL parameters.',
          'Our server caches the compact report under a hashed cache key for up to 24 hours and uses pseudonymized temporary IP-based counters to prevent abuse. Full Google reports and raw IP addresses are not stored permanently in the audit application. Processing supports the requested audit and secure operation (Art. 6(1)(f) GDPR).',
          'The audit is optional. The inspected URL is not sent to Google unless you actively start the scan. Google’s privacy policy is available at policies.google.com/privacy.',
        ],
      },
      {
        title: 'DCR//TOOLS – free downloads',
        paragraphs: [
          'Free product files are provided through our own Infrastructure API. When a file retrieval starts, product, version and time are recorded in server-side statistics. Integrity checks alone are not counted as downloads. The statistics do not store IP addresses, user identifiers, cookies or personal profiles.',
          'To prevent abuse, IP addresses are used for short-lived pseudonymized rate-limit counters in the server-side cache. These counters expire after the respective one-minute window. The general information on technical server logs remains applicable.',
        ],
      },
      {
        title: 'DCR//TOOLS – Shop preview',
        paragraphs: environment.shop.enabled ? [
          'The shop is currently a preview. Inputs in the simulated order and withdrawal forms are processed only within the browser form and are not sent to a shop backend or stored permanently. Please use example data only. No orders, payments or withdrawals are initiated.',
          'Custom inquiries from the shop use the existing contact form, as described above. Before sales begin, this policy will be extended to describe the actual processing of order, payment, invoice and download data and withdrawals.',
          'The support form prepares an email draft locally in your browser. Nothing is automatically submitted or stored by the shop. Opening the draft passes your inputs to your email application. Only when you send the message do we receive the information and any attachments you choose to handle your request. The information on direct email contact applies.',
        ] : [
          'DCR//TOOLS is published as a product preview. Ordering, payment and withdrawal are not yet available. Product reports are processed through the contact service. Product media is publicly accessible. You can download free products without a customer account.',
          'General and custom inquiries from the shop use the existing contact form, as described above. Before sales begin, this policy will be extended to describe the actual processing of order, payment, invoice and download data and withdrawals.',
        ],
      },
      {
        title: 'Direct contact by email',
        paragraphs: [
          'If you contact me directly by email, the sender address, message content and technically required mail metadata are processed to the extent necessary to handle and answer your inquiry. Sensitive documents should not be sent unencrypted in the initial contact.',
        ],
      },
      {
        title: 'Local storage and necessary cookies',
        paragraphs: [
          'The website may store your privacy/cookie settings locally in your browser. This information remains on your device and is not used for tracking.',
          'The contact form uses a technically necessary CSRF cookie. It is used exclusively to protect against cross-site request forgery and cannot be read by JavaScript because it is HttpOnly.',
        ],
      },
      {
        title: 'Hosting and server operation',
        paragraphs: [
          'The website and the server-side Infrastructure API are operated on rented server infrastructure provided by netcup GmbH, Emmy-Noether-Straße 10, 76131 Karlsruhe, Germany. Technically necessary connection data may be processed in this context. The server, web application and mail services are administered independently within this infrastructure.',
        ],
      },
      {
        title: 'Server logs',
        paragraphs: [
          'When the website is accessed, technically necessary server log data may be processed, such as IP address, request time, requested URL, user agent and technical status information. This data is used only for secure and stable operation, abuse prevention and error analysis. Form content and email addresses are not written to the technical API logs.',
        ],
      },
      {
        title: 'External services and recipients',
        paragraphs: [
          'Material Symbols, Inter and JetBrains Mono are served locally. The website does not embed external tracking scripts or social-media widgets. A URL is sent to Google PageSpeed Insights only after the user explicitly starts an audit.',
          'Personal data is disclosed only to technical recipients where necessary for operation, communication or legal obligations. Personal data is not shared for advertising purposes or sold.',
        ],
      },
      {
        title: 'Storage period',
        paragraphs: [
          'Personal data from contact inquiries is retained only for as long as necessary to process the inquiry, continue the resulting communication and comply with any applicable statutory retention obligations. Technical log data is retained only for the periods required for operation, security and error analysis.',
        ],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'Subject to the applicable legal requirements, you have rights including access, rectification, erasure, restriction of processing, data portability and objection. Consent that has been given can be withdrawn with effect for the future.',
          'You also have the right to lodge a complaint with a competent data protection supervisory authority. Privacy-related requests can be sent to kontakt@design-code-repeat.de.',
        ],
      },
      { title: 'Last updated', paragraphs: ['Last updated: 25 November 2026.'] },
    ],
  },
};
