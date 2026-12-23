/** @file Produkte und lokalisierte Beschreibungen von DCR//TOOLS. */

export type ShopLanguage = 'de' | 'en';
export type ShopCategory = 'indesign' | 'excel' | 'word' | 'photoshop' | 'illustrator' | 'project' | 'bundle';

interface ProductCopy {
  readonly description: string;
  readonly features: readonly string[];
  readonly compatibility?: string;
  readonly documentation?: string;
  readonly downloadDescription?: string;
  readonly preview?: { readonly alt: string; readonly caption: string };
  readonly optionalFeatures?: readonly string[];
  readonly comparison?: { readonly alt: string; readonly caption: string };
  readonly quickStart?: { readonly title: string; readonly steps: readonly { readonly title: string; readonly text: string }[] };
}

/** Darstellungsdaten eines Produkts mit Preis in Cent. */
export interface ShopProduct {
  readonly slug: string;
  readonly code: string;
  readonly name: Readonly<Record<ShopLanguage, string>>;
  readonly category: ShopCategory;
  readonly cents: number;
  readonly accent: string;
  readonly icon?: string;
  readonly thumbnail?: boolean;
  readonly bundleSlug?: string;
  readonly copy: Readonly<Record<ShopLanguage, ProductCopy>>;
}

/** Gemeinsame optionale Erweiterungen der Kalendergeneratoren. */
const CALENDAR_OPTIONS = {
  de: ['Geburtstage über ein Formular erfassen', 'Feiertage nach Bundesland auswählen'],
  en: ['Enter birthdays in a form', 'Select public holidays by German federal state'],
} as const;

/** Erste Kollektion zur Erprobung von Einzelprodukten, Bundle und Gratisdownload. */
export const SHOP_PRODUCTS: readonly ShopProduct[] = [
  {
    slug: 'year-grid', bundleSlug: 'calendar-bundle', code: 'CAL/001', name: { de: 'Wandkalender', en: 'Wall Calendar' }, category: 'indesign', cents: 1990, accent: '#b5ff3b',
    copy: {
      de: { description: 'Gestalte deinen Wandkalender in wenigen Schritten: Jahr, Format, Farbe und Logo auswählen – den Rest übernimmt das Skript. Für A1, A0, 1.070 × 700 mm oder ein eigenes Querformat.', features: ['Einseitige Jahresübersicht mit ISO-Kalenderwochen und optionalen Randmonaten', 'Jahresauswahl, individuelle Akzentfarbe und eigenes Logo', 'Gesetzliche Feiertage nach Bundesland ab 2017, optionale regionale Feiertage und Anlässe', 'Geburtstage über einen Eingabedialog; mehrere Personen pro Tag möglich', 'Deutsch und Englisch für Dialog und Kalender; lokale Ausführung als UXP-Skript'] },
      en: { description: 'Create your wall calendar in a few simple steps: choose the year, format, colour and logo, and let the script do the rest. For A1, A0, 1,070 × 700 mm or a custom landscape format.', features: ['Single-page annual overview with ISO weeks and optional adjacent months', 'Year selection, custom accent colour and logo', 'Public holidays by German federal state from 2017, optional local holidays and occasions', 'Birthday entry dialog with support for multiple people per day', 'German and English dialog and calendar; locally executed UXP script'] },
    },
  },
  {
    slug: 'year-at-a-glance', bundleSlug: 'calendar-bundle', code: 'CAL/002', name: { de: 'Jahresübersicht', en: 'Year at a Glance' }, category: 'indesign', cents: 1990, accent: '#75d9ff',
    copy: {
      de: { description: 'Zwölf Monatsraster auf einem Blatt. Die kompakte Jahresübersicht passt auf A4 bis A2 und lässt sich auch für freie Papiermaße erstellen.', features: ['Ein editierbares Blatt mit zwölf quadratischen Monatsrastern', 'A4, A3 und A2 hoch und quer sowie freie Formate ab A4', 'Optionale Kalenderwochen, Markierungen und Listen für Feiertage und Geburtstage', 'Akzentfarbe und eigenes Logo'], optionalFeatures: CALENDAR_OPTIONS.de },
      en: { description: 'Twelve month grids on one sheet. Create a compact overview for A4 to A2 or set your own paper size.', features: ['One editable sheet with twelve square month grids', 'A4, A3 and A2 portrait or landscape, plus custom sizes from A4', 'Optional week numbers, markers and lists for holidays and birthdays', 'Accent colour and your own logo'], optionalFeatures: CALENDAR_OPTIONS.en },
    },
  },
  {
    slug: 'weekly-planner', bundleSlug: 'calendar-bundle', code: 'CAL/003', name: { de: 'Wochenplaner', en: 'Weekly Planner' }, category: 'indesign', cents: 1990, accent: '#ff79d7',
    copy: {
      de: { description: 'Eine Seite pro Woche mit Platz für Termine und Notizen. Für den Schreibtisch oder zum Abheften im eigenen Organizer.', features: ['52 oder 53 editierbare Wochenblätter mit Schreiblinien', 'A4, A5, US Letter und freie Maße', 'Bindungsrand von 5 bis 25 mm, bei seitlicher Bindung für Duplex spiegelbar', 'Akzentfarbe und eigenes Logo'], optionalFeatures: CALENDAR_OPTIONS.de },
      en: { description: 'One page per week with space for appointments and notes. Use it at your desk or in your own organiser.', features: ['52 or 53 editable weekly pages with ruled writing areas', 'A4, A5, US Letter and custom sizes', '5 to 25 mm binding margin with optional mirroring for duplex printing', 'Accent colour and your own logo'], optionalFeatures: CALENDAR_OPTIONS.en },
    },
  },
  {
    slug: 'calendar-bundle', code: 'CAL/SET', name: { de: 'Kalender-Komplettpaket', en: 'Complete Calendar Set' }, category: 'bundle', cents: 4990, accent: '#c8a2ff',
    copy: {
      de: { description: 'Drei Kalender für die Wand, den Jahresüberblick und die Planung von Woche zu Woche.', features: ['Wandkalender, Jahresübersicht und Wochenplaner', 'Drei getrennt nutzbare Generatoren', 'Jeweils mit Dokumentation und Beispielen'], optionalFeatures: CALENDAR_OPTIONS.de },
      en: { description: 'Three calendars for the wall, a compact view of the year and week-by-week planning.', features: ['Wall Calendar, Year at a Glance and Weekly Planner', 'Three individually usable generators', 'Documentation and examples for each tool'], optionalFeatures: CALENDAR_OPTIONS.en },
    },
  },
  {
    slug: 'text-formatting', code: 'ID/004', name: { de: 'Textformatierung', en: 'Text Formatting' }, category: 'indesign', cents: 490, accent: '#ff79b8', icon: 'format_paint',
    copy: {
      de: {
        description: 'Vom Rohtext zum einheitlichen Layout: Lege deine Formatierungsregeln fest, prüfe die Fundstellen im Textkontext und übernimm alle gewünschten Änderungen in einem Durchlauf. Ideal für wiederkehrende Aufgaben in Katalogen, Preislisten und redaktionellen Dokumenten.',
        features: [
          'Absatz- und Zeichenformate anhand von Textmustern zuweisen oder im Dialog neu anlegen',
          'Mehrere Regeln kombinieren, auch ohne RegEx-Kenntnisse',
          'Fehlende Leerzeichen ergänzen und manuelle Zeilenumbrüche sowie leere Absätze bearbeiten',
          'Aktuellen Textfluss oder das gesamte Dokument mit verketteten und unabhängigen Textrahmen durchsuchen',
          'Treffer im Originaltext prüfen, einzeln abwählen und gemeinsam anwenden',
          'Eigene Regelsätze lokal als JSON speichern und erneut verwenden',
          'Änderungen in einem Rückgängig-Schritt zusammenfassen; lokale Ausführung ohne zusätzliche Bibliotheken',
        ],
        comparison: { alt: 'Identischer Beispieltext links als Rohtext, rechts mit großen Kapitelüberschriften, fetten Zwischentiteln und blau hervorgehobenen Preisen.', caption: 'Illustratives Vorher-Nachher-Satzbeispiel auf Basis der mitgelieferten IDML-Datei und des Beispiel-Regelsatzes. Die Formatierung verwendet deine InDesign-Formate.' },
        quickStart: { title: 'In vier Schritten vom Rohtext zum Layout', steps: [
          { title: 'Einmal einrichten', text: 'ZIP entpacken und das Skript wie in der Anleitung beschrieben in den InDesign-Skripteordner kopieren.' },
          { title: 'Regeln festlegen', text: 'Dokument öffnen, Suchbereich wählen und eigene Regeln anlegen oder den mitgelieferten Beispiel-Regelsatz laden.' },
          { title: 'Treffer prüfen', text: 'Analyse starten, Fundstellen im Originaltext kontrollieren und nicht gewünschte Treffer abwählen.' },
          { title: 'Änderungen anwenden', text: 'Bestätigte Treffer gemeinsam übernehmen. Bei Bedarf alles in einem Schritt rückgängig machen.' },
        ] },
      },
      en: {
        description: 'Turn raw text into a consistent layout: set your formatting rules, review matches in context and apply all selected changes in a single pass. Ideal for repetitive tasks in catalogues, price lists and editorial documents.',
        features: [
          'Assign paragraph and character styles using text patterns or create styles in the dialog',
          'Combine multiple rules without needing regex knowledge',
          'Add missing spaces and process manual line breaks and empty paragraphs',
          'Search the current story or the entire document, including linked and independent text frames',
          'Review matches in their original context, deselect individual matches and apply the selection together',
          'Save your own rule sets locally as JSON and reuse them',
          'Undo changes in a single step; runs locally without additional libraries',
        ],
        comparison: { alt: 'The same German sample text shown unformatted on the left and with larger chapter headings, bold subheadings and blue prices on the right.', caption: 'Illustrative before-and-after layout based on the included German IDML document and sample rule set. Formatting uses your InDesign styles.' },
        quickStart: { title: 'From raw text to layout in four steps', steps: [
          { title: 'Set up once', text: 'Extract the ZIP and copy the script to the InDesign Scripts folder as described in the guide.' },
          { title: 'Set your rules', text: 'Open your document, choose the search scope and create your own rules or load the included sample rule set.' },
          { title: 'Review matches', text: 'Run the analysis, review matches in the original text and deselect any unwanted changes.' },
          { title: 'Apply changes', text: 'Apply the selected matches together. Undo all changes in one step if needed.' },
        ] },
      },
    },
  },
  {
    slug: 'repeat-sheet', code: 'PRINT/001', name: { de: 'Nutzenbogen', en: 'Repeat Sheet' }, category: 'indesign', cents: 0, accent: '#ffca70',
    copy: {
      de: { description: 'Montiere Visitenkarten, Sticker oder Etiketten aus einem Druck-PDF auf einem Bogen mit Schnittmarken.', features: ['PDF direkt im Skript auswählen und in Originalgröße platzieren', 'A4, RA4, SRA4, A3, RA3 und SRA3 hoch und quer', 'Einstellbare Abstände und Schnittmarken für Einzel- oder gemeinsame Schnittkanten', 'Kostenloser ZIP-Download ohne Kundenkonto'] },
      en: { description: 'Impose business cards, stickers or labels from a print PDF onto a sheet with crop marks.', features: ['Choose a PDF directly in the script and place it at original size', 'A4, RA4, SRA4, A3, RA3 and SRA3 in portrait or landscape', 'Adjustable gaps and crop marks for individual or shared trim edges', 'Free ZIP download without an account'] },
    },
  },
  {
    slug: 'cyber-analytics-dark', code: 'XL/003', name: { de: 'Cyber Analytics Dark', en: 'Cyber Analytics Dark' },
    category: 'excel', cents: 0, accent: '#45def3', icon: 'monitoring', thumbnail: true,
    copy: {
      de: {
        description: 'Vertriebsdashboard im Dark Design für Umsatz, Gewinn, Transaktionen und Marge. Ersetze die Beispieldaten durch eigene Zahlen und vergleiche Kategorien, Regionen und Zeiträume.',
        features: ['Filter für Jahr, Monat, Kategorie und Region', 'Umsatzentwicklung mit Vorjahresvergleich, regionale Auswertung und monatliche Umsatzziele', 'Fiktive Beispieldaten, Einstellungen und Anleitung direkt in der Arbeitsmappe'],
        compatibility: 'Microsoft Excel (.xlsx). Arbeitsmappe und Anleitung sind auf Deutsch.',
        documentation: 'Der ZIP-Download enthält eine HTML-Kurzanleitung. Das Tabellenblatt „Anleitung“ enthält den ausführlichen Praxisleitfaden. Ersetze die fiktiven Transaktionen im Blatt „Daten“.',
        downloadDescription: 'ZIP mit Excel-Arbeitsmappe, HTML-Anleitung und Lizenz',
        preview: { alt: 'Dunkles Excel-Dashboard mit Umsatz, Gewinn, Transaktionen, Marge und Vertriebsdiagrammen.', caption: 'Dashboard-Ausschnitt mit fiktiven Vertriebsdaten.' },
      },
      en: {
        description: 'Dark sales dashboard for revenue, profit, transactions and margin. Replace the sample data with your own figures and compare categories, regions and periods.',
        features: ['Filter by year, month, category and region', 'Revenue trends and year-over-year comparison, regional analysis and monthly revenue targets', 'Fictional sample data, settings and instructions in the workbook'],
        compatibility: 'Microsoft Excel (.xlsx). The workbook and guide are in German.',
        documentation: 'The ZIP includes a quick-start HTML guide. For the detailed guide, open the “Anleitung” sheet and replace the sample transactions on the “Daten” sheet.',
        downloadDescription: 'ZIP with Excel workbook, HTML guide and licence',
        preview: { alt: 'Dark Excel dashboard showing revenue, profit, transactions, margin and sales charts.', caption: 'Dashboard excerpt with fictional sales data.' },
      },
    },
  },
  {
    slug: 'social-insights-light', code: 'XL/004', name: { de: 'Social Insights Light', en: 'Social Insights Light' },
    category: 'excel', cents: 0, accent: '#75d9ff', icon: 'bar_chart', thumbnail: true,
    copy: {
      de: {
        description: 'Helles Excel-Dashboard für das Social-Media-Reporting. Vergleiche Impressionen, Interaktionen, Engagement-Rate und Linkklicks nach Plattform und Beitragsformat.',
        features: ['Filter für Jahr, Monat, Plattform und Format', 'Jahresvergleich, Plattform- und Formatauswertung sowie ein einstellbares Engagement-Ziel', 'Manuell gepflegte Beitragsdaten mit fiktiven Beispielen und integrierter Anleitung'],
        compatibility: 'Microsoft Excel (.xlsx). Arbeitsmappe und Anleitung sind auf Deutsch.',
        documentation: 'Der ZIP-Download enthält eine HTML-Kurzanleitung. Das Tabellenblatt „Anleitung“ enthält den ausführlichen Praxisleitfaden. Ersetze die fiktiven Beiträge im Blatt „Daten“.',
        downloadDescription: 'ZIP mit Excel-Arbeitsmappe, HTML-Anleitung und Lizenz',
        preview: { alt: 'Helles Excel-Dashboard mit Impressionen, Interaktionen, Engagement-Rate und Linkklicks.', caption: 'Dashboard-Ausschnitt mit fiktiven Social-Media-Daten.' },
      },
      en: {
        description: 'Light Excel dashboard for social media reporting. Compare impressions, interactions, engagement rate and link clicks by platform and post format.',
        features: ['Filter by year, month, platform and format', 'Year-over-year comparison, platform and format breakdowns, and a configurable engagement target', 'Manually maintained post data with fictional examples and a built-in guide'],
        compatibility: 'Microsoft Excel (.xlsx). The workbook and guide are in German.',
        documentation: 'The ZIP includes a quick-start HTML guide. For the detailed guide, open the “Anleitung” sheet and replace the sample posts on the “Daten” sheet.',
        downloadDescription: 'ZIP with Excel workbook, HTML guide and licence',
        preview: { alt: 'Light Excel dashboard showing impressions, interactions, engagement rate and link clicks.', caption: 'Dashboard excerpt with fictional social media data.' },
      },
    },
  },
  {
    slug: 'jahreskalender-a3', code: 'CAL/004', name: { de: 'Jahreskalender A3', en: 'A3 Perpetual Calendar' },
    category: 'indesign', cents: 0, accent: '#72e4a7', icon: 'calendar_month', thumbnail: true,
    copy: {
      de: {
        description: 'Jahresunabhängiger Kalender im A3-Querformat mit zwölf Monatsspalten, leerem Jahresfeld und dezenten dunkelgrünen Balken.',
        features: ['420 × 297 mm mit Tageszahlen und Schreiblinien für alle 366 Kalendertage', 'Der 29. Februar ist enthalten. Das Jahr lässt sich in InDesign oder nach dem Druck von Hand ergänzen.', 'Text und Linien auf getrennten Ebenen in InDesign editieren'],
        compatibility: 'Adobe InDesign Desktop mit UXP-Skriptunterstützung (.idjs).',
        documentation: 'Die deutsche Anleitung im ZIP erklärt die Installation des Skripts und das Anlegen des Kalenderdokuments.',
        downloadDescription: 'ZIP mit InDesign-Skript, HTML-Anleitung und Lizenz',
        preview: { alt: 'A3-Querformat mit zwölf Monatsspalten, leeren Tageszeilen und dunkelgrünen Balken.', caption: 'Darstellung des Kalenderlayouts mit leerem Jahresfeld.' },
      },
      en: {
        description: 'Perpetual A3 landscape calendar with twelve month columns, a blank year field and subtle dark-green bars.',
        features: ['420 × 297 mm with day numbers and writing lines for all 366 calendar days', '29 February is included. Add the year in InDesign or by hand after printing.', 'Edit text and lines on separate layers in InDesign'],
        compatibility: 'Adobe InDesign desktop with UXP script support (.idjs).',
        documentation: 'The German guide in the ZIP explains how to install the script and create the calendar document.',
        downloadDescription: 'ZIP with an InDesign script, HTML guide and licence',
        preview: { alt: 'A3 landscape layout with twelve month columns, blank writing rows and dark-green bars.', caption: 'Calendar layout illustration with a blank year field.' },
      },
    },
  },
];

/** Liefert ausschließlich die explizit zugeordneten Produkte eines Bundles. */
export function shopBundleProducts(bundleSlug: string): readonly ShopProduct[] {
  return SHOP_PRODUCTS.filter(product => product.bundleSlug === bundleSlug);
}

/** Liefert den lokalisierten Preis für einen Betrag in Cent. */
export function formatShopPrice(cents: number, language: ShopLanguage): string {
  return new Intl.NumberFormat(language === 'de' ? 'de-DE' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
  }).format(cents / 100);
}

/** Liefert die lokale Adresse einer Vorschaugrafik. */
export function shopImage(product: ShopProduct, view: 'cover' | 'layout' = 'cover'): string {
  return `assets/images/shop/${product.slug}-${view}.webp`;
}
