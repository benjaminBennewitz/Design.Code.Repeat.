/** @file Sprachabhängige Texte und Anfragearten des Produktsupports. */

export const SUPPORT_TYPES = ['bug', 'help', 'feature', 'order', 'download', 'other'] as const;
export type SupportType = typeof SUPPORT_TYPES[number];

/** Texte für Formular, Validierung und den lokalen E-Mail-Entwurf. */
export const SUPPORT_COPY = {
  de: {
    title: 'Hilfe & Support', intro: 'Melde einen Fehler oder stell eine Frage zu einem DCR//TOOLS-Produkt.', response: 'Rückmeldung innerhalb von 48 Stunden.',
    back: 'Zum Shop', form: 'Deine Anfrage', type: 'Art der Anfrage', product: 'Produkt', noProduct: 'Kein bestimmtes Produkt',
    types: { bug: 'Fehler melden', help: 'Hilfe zur Anwendung', feature: 'Verbesserung vorschlagen', order: 'Frage zur Bestellung', download: 'Hilfe beim Download', other: 'Sonstiges' },
    name: 'Name', email: 'E-Mail-Adresse', version: 'Produktversion', software: 'Programmversion', os: 'Betriebssystem', unknown: 'Nicht angegeben',
    order: 'Bestellnummer (falls vorhanden)', technical: 'Technische Informationen', message: 'Deine Nachricht', bugMessage: 'Was funktioniert nicht?',
    featureMessage: 'Dein Verbesserungsvorschlag', steps: 'Schritte zum Nachvollziehen', error: 'Fehlermeldung (falls vorhanden)',
    screenshot: 'Screenshots helfen bei der Fehlersuche. Sende sie bei Bedarf separat per E-Mail und nenne das Produkt.', privacyHint: 'Bitte keine vertraulichen Dokumente oder personenbezogenen Daten Dritter übermitteln.',
    privacy: 'Datenschutz', privacyConsent: 'Ich habe die Datenschutzhinweise zur Kenntnis genommen. *',
    privacyRequired: 'Bitte bestätige die Datenschutzhinweise.',
    send: 'Meldung senden', sending: 'Wird gesendet …', sent: 'Danke. Deine Meldung ist eingegangen.',
    required: 'Bitte fülle dieses Feld aus.', invalidEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.', invalid: 'Bitte prüfe deine Eingabe.', optional: 'optional',
    contact: 'Alternativ erreichst du mich direkt per E-Mail.', subject: 'DCR//TOOLS Support', otherOs: 'Anderes',
  },
  en: {
    title: 'Help & support', intro: 'Report a bug or ask a question about a DCR//TOOLS product.', response: 'A response within 48 hours.',
    back: 'Back to shop', form: 'Your request', type: 'Request type', product: 'Product', noProduct: 'No specific product',
    types: { bug: 'Report a bug', help: 'Help using a tool', feature: 'Suggest an improvement', order: 'Order question', download: 'Download help', other: 'Other' },
    name: 'Name', email: 'Email address', version: 'Product version', software: 'Application version', os: 'Operating system', unknown: 'Not specified',
    order: 'Order number (if available)', technical: 'Technical information', message: 'Your message', bugMessage: 'What is not working?',
    featureMessage: 'Your improvement suggestion', steps: 'Steps to reproduce', error: 'Error message (if available)',
    screenshot: 'Screenshots help diagnose issues. If needed, send them separately by email and include the product name.', privacyHint: 'Do not send confidential documents or personal data belonging to other people.',
    privacy: 'Privacy', privacyConsent: 'I have read the privacy notice. *',
    privacyRequired: 'Please confirm that you have read the privacy notice.',
    send: 'Send report', sending: 'Sending …', sent: 'Thank you. Your report has been received.',
    required: 'Please complete this field.', invalidEmail: 'Please enter a valid email address.', invalid: 'Please check your input.', optional: 'optional',
    contact: 'Alternatively, contact me directly by email.', subject: 'DCR//TOOLS Support', otherOs: 'Other',
  },
} as const;
