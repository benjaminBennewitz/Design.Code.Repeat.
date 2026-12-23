/** @file Metadaten der Produktdateien und ihrer Lieferumfänge. */

import { ShopLanguage } from './shop-products.data';

/** Eine Datei im veröffentlichten Lieferumfang. */
export interface ShopPackageFile {
  readonly path: string;
  readonly bytes: number;
  readonly icon: string;
  readonly description: Readonly<Record<ShopLanguage, string>>;
}

/** Beschreibt eine konkrete, unveränderliche Paketversion. */
export interface ShopPackage {
  readonly filename: string;
  readonly format?: 'XLSX';
  readonly version: string;
  readonly bytes: number;
  readonly sha256: string;
  readonly files: readonly ShopPackageFile[];
}

/** Aus dem gelieferten ZIP abgeleitet; später aus der Shop-API beziehen. */
export const SHOP_PACKAGES: Readonly<Partial<Record<string, ShopPackage>>> = {
  "text-formatting": {
    "filename": "DCR-TOOLS_Textformatierung_v0.1.9.zip",
    "version": "0.1.9",
    "bytes": 41910,
    "sha256": "eda3d7998b1b8220597fb651db62d58c9823b11eb62f1f8d0facafc70ea98e2a",
    "files": [
      {
        "path": "DCR-TOOLS_Textformatierung.idjs",
        "bytes": 67975,
        "icon": "code",
        "description": {
          "de": "UXP-Skript für Adobe InDesign",
          "en": "UXP script for Adobe InDesign"
        }
      },
      {
        "path": "Textformatierung-Anleitung.html",
        "bytes": 17306,
        "icon": "description",
        "description": {
          "de": "Deutsche Anleitung mit Installation und Bedienung",
          "en": "German guide with setup and instructions"
        }
      },
      {
        "path": "Lizenz.txt",
        "bytes": 1664,
        "icon": "gavel",
        "description": {
          "de": "Lizenzbedingungen",
          "en": "Licence terms"
        }
      },
      {
        "path": "Beispiele/01-Redaktioneller-Rohtext.idml",
        "bytes": 4609,
        "icon": "description",
        "description": {
          "de": "Redaktioneller Rohtext mit vorbereiteten Formaten",
          "en": "Editorial raw text with prepared styles"
        }
      },
      {
        "path": "Beispiele/02-Grenzfaelle.idml",
        "bytes": 4608,
        "icon": "description",
        "description": {
          "de": "Beispieldokument für Grenzfälle",
          "en": "Sample document for edge cases"
        }
      },
      {
        "path": "Beispiele/03-Mehrere-Textfluesse.idml",
        "bytes": 6069,
        "icon": "description",
        "description": {
          "de": "Beispiel mit mehreren Textflüssen",
          "en": "Sample with multiple stories"
        }
      },
      {
        "path": "Beispiele/Beispiel-Regelsatz.json",
        "bytes": 551,
        "icon": "code",
        "description": {
          "de": "Wiederverwendbarer Regelsatz für Überschriften und Preise",
          "en": "Reusable rule set for headings and prices"
        }
      },
      {
        "path": "Beispiele/Erwartete-Treffer.txt",
        "bytes": 3879,
        "icon": "description",
        "description": {
          "de": "Erwartete Treffer zur Kontrolle der Beispiele",
          "en": "Expected matches for checking the examples"
        }
      }
    ]
  },
  "year-grid": {
    "filename": "DCR-TOOLS_Wandkalender_v0.1.9.zip",
    "version": "0.1.9",
    "bytes": 369934,
    "sha256": "01fd657e1ccc9cd67a7f4f38edfd90ee474d24bf60a2b178f2f914ef1dbd6df1",
    "files": [
      {
        "path": "DCR-TOOLS_Wandkalender.idjs",
        "bytes": 50177,
        "icon": "code",
        "description": {
          "de": "UXP-Skript für Adobe InDesign",
          "en": "UXP script for Adobe InDesign"
        }
      },
      {
        "path": "Wandkalender-Anleitung.html",
        "bytes": 16896,
        "icon": "description",
        "description": {
          "de": "Deutsche Anleitung mit Installation und Bedienung",
          "en": "German guide with setup and instructions"
        }
      },
      {
        "path": "Lizenz.txt",
        "bytes": 1825,
        "icon": "gavel",
        "description": {
          "de": "Lizenzbedingungen",
          "en": "Licence terms"
        }
      },
      {
        "path": "Beispiele/Beispiel-Logo.png",
        "bytes": 96707,
        "icon": "image",
        "description": {
          "de": "Beispiel-Logo als PNG",
          "en": "Sample logo as a PNG"
        }
      },
      {
        "path": "Beispiele/Geburtstage.txt",
        "bytes": 182,
        "icon": "description",
        "description": {
          "de": "Beispiel-Geburtstage als TXT",
          "en": "Sample birthdays as a text file"
        }
      },
      {
        "path": "Beispiele/Satzvorschau-A1.pdf",
        "bytes": 262755,
        "icon": "picture_as_pdf",
        "description": {
          "de": "A1-Satzvorschau aus dem Kalenderlayout",
          "en": "A1 preview from the calendar layout"
        }
      }
    ]
  },
  "year-at-a-glance": {
    "filename": "DCR-TOOLS_Jahresuebersicht_v0.1.2.zip",
    "version": "0.1.2",
    "bytes": 369201,
    "sha256": "87d166b2981134a8c057da25758c01c8caecb44b37c59b8d0cace3fb3cfeaa07",
    "files": [
      {
        "path": "DCR-TOOLS_Jahresuebersicht.idjs",
        "bytes": 55984,
        "icon": "code",
        "description": {
          "de": "UXP-Skript für Adobe InDesign",
          "en": "UXP script for Adobe InDesign"
        }
      },
      {
        "path": "Jahresuebersicht-Anleitung.html",
        "bytes": 14632,
        "icon": "description",
        "description": {
          "de": "Deutsche Anleitung mit Installation und Bedienung",
          "en": "German guide with setup and instructions"
        }
      },
      {
        "path": "Lizenz.txt",
        "bytes": 1835,
        "icon": "gavel",
        "description": {
          "de": "Lizenzbedingungen",
          "en": "Licence terms"
        }
      },
      {
        "path": "Beispiele/Beispiel-Logo.png",
        "bytes": 96707,
        "icon": "image",
        "description": {
          "de": "Beispiel-Logo als PNG",
          "en": "Sample logo as a PNG"
        }
      },
      {
        "path": "Beispiele/Geburtstage.txt",
        "bytes": 182,
        "icon": "description",
        "description": {
          "de": "Beispiel-Geburtstage als TXT",
          "en": "Sample birthdays as a text file"
        }
      },
      {
        "path": "Beispiele/Satzvorschau-A4.pdf",
        "bytes": 261366,
        "icon": "picture_as_pdf",
        "description": {
          "de": "A4-Satzvorschau aus dem Kalenderlayout",
          "en": "A4 preview from the calendar layout"
        }
      }
    ]
  },
  "weekly-planner": {
    "filename": "DCR-TOOLS_Wochenplaner_v0.1.3.zip",
    "version": "0.1.3",
    "bytes": 222983,
    "sha256": "2db2e64d9e2d8bb6e3c71870c1255ba1d344664c723a8fa869f8bb8d0099405a",
    "files": [
      {
        "path": "DCR-TOOLS_Wochenplaner.idjs",
        "bytes": 55188,
        "icon": "code",
        "description": {
          "de": "UXP-Skript für Adobe InDesign",
          "en": "UXP script for Adobe InDesign"
        }
      },
      {
        "path": "Wochenplaner-Anleitung.html",
        "bytes": 15586,
        "icon": "description",
        "description": {
          "de": "Deutsche Anleitung mit Installation und Bedienung",
          "en": "German guide with setup and instructions"
        }
      },
      {
        "path": "Lizenz.txt",
        "bytes": 1831,
        "icon": "gavel",
        "description": {
          "de": "Lizenzbedingungen",
          "en": "Licence terms"
        }
      },
      {
        "path": "Beispiele/Beispiel-Logo.png",
        "bytes": 96707,
        "icon": "image",
        "description": {
          "de": "Beispiel-Logo als PNG",
          "en": "Sample logo as a PNG"
        }
      },
      {
        "path": "Beispiele/Geburtstage.txt",
        "bytes": 182,
        "icon": "description",
        "description": {
          "de": "Beispiel-Geburtstage als TXT",
          "en": "Sample birthdays as a text file"
        }
      },
      {
        "path": "Beispiele/Satzvorschau-A4.pdf",
        "bytes": 127166,
        "icon": "picture_as_pdf",
        "description": {
          "de": "A4-Satzvorschau aus dem Kalenderlayout",
          "en": "A4 preview from the calendar layout"
        }
      }
    ]
  },
  "repeat-sheet": {
    "filename": "DCR-TOOLS_Nutzenbogen_v0.2.0.zip",
    "version": "0.2.0",
    "bytes": 68298,
    "sha256": "40e7eee8e7b5121ce74a45bba693fb1c6c309f02bbee9498acdd6c4fb0439536",
    "files": [
      {
        "path": "DCR-TOOLS_Nutzenbogen.idjs",
        "bytes": 20900,
        "icon": "code",
        "description": {
          "de": "UXP-Skript für Adobe InDesign",
          "en": "UXP script for Adobe InDesign"
        }
      },
      {
        "path": "Nutzenbogen-Anleitung.html",
        "bytes": 10461,
        "icon": "description",
        "description": {
          "de": "Deutsche Anleitung mit Installation und Bedienung",
          "en": "German guide with setup and instructions"
        }
      },
      {
        "path": "Lizenz.txt",
        "bytes": 1799,
        "icon": "gavel",
        "description": {
          "de": "Lizenzbedingungen",
          "en": "Licence terms"
        }
      },
      {
        "path": "Beispiele/Beispiel-Visitenkarte.pdf",
        "bytes": 30303,
        "icon": "picture_as_pdf",
        "description": {
          "de": "Beispiel-Visitenkarte mit 3 mm Anschnitt",
          "en": "Sample business card with 3 mm bleed"
        }
      },
      {
        "path": "Beispiele/Beispielbogen-SRA3.pdf",
        "bytes": 43741,
        "icon": "picture_as_pdf",
        "description": {
          "de": "SRA3-Beispielbogen mit Schnittmarken",
          "en": "Sample SRA3 sheet with crop marks"
        }
      }
    ]
  },
  "calendar-bundle": {
    "filename": "DCR-TOOLS_Kalender-Komplettpaket_v1.0.0.zip",
    "version": "1.0.0",
    "bytes": 962486,
    "sha256": "20a9cc86a58461c9c46318bd2b1b7326162f32df14e97fae76c2be363bf0ffe1",
    "files": [
      {
        "path": "DCR-TOOLS_Wandkalender_v0.1.9.zip",
        "bytes": 369934,
        "icon": "folder_zip",
        "description": {
          "de": "Wandkalender mit Skript, Anleitung, Lizenz und Beispielen",
          "en": "Wandkalender with script, guide, licence and examples"
        }
      },
      {
        "path": "DCR-TOOLS_Jahresuebersicht_v0.1.2.zip",
        "bytes": 369201,
        "icon": "folder_zip",
        "description": {
          "de": "Jahresübersicht mit Skript, Anleitung, Lizenz und Beispielen",
          "en": "Jahresuebersicht with script, guide, licence and examples"
        }
      },
      {
        "path": "DCR-TOOLS_Wochenplaner_v0.1.3.zip",
        "bytes": 222983,
        "icon": "folder_zip",
        "description": {
          "de": "Wochenplaner mit Skript, Anleitung, Lizenz und Beispielen",
          "en": "Wochenplaner with script, guide, licence and examples"
        }
      }
    ]
  },
  "cyber-analytics-dark": {
    "filename": "DCR-TOOLS_Cyber-Analytics-Dark_v8.zip",
    "version": "8",
    "bytes": 105320,
    "sha256": "9987da3f7ad2ca3736fdb8e216b307ec410a6ee2d03bb38d98759f2ee8b25a91",
    "files": [
      {
        "path": "Cyber_Analytics_Dark_v8.xlsx",
        "bytes": 109799,
        "icon": "table_chart",
        "description": {
          "de": "Excel-Arbeitsmappe mit Beispieldaten und integrierter Anleitung",
          "en": "Excel workbook with sample data and built-in guide"
        }
      },
      {
        "path": "Cyber-Analytics-Dark-Anleitung.html",
        "bytes": 11790,
        "icon": "description",
        "description": {
          "de": "Deutsche HTML-Anleitung",
          "en": "German HTML guide"
        }
      },
      {
        "path": "Lizenz.txt",
        "bytes": 1730,
        "icon": "gavel",
        "description": {
          "de": "Lizenzbedingungen",
          "en": "Licence terms"
        }
      }
    ]
  },
  "social-insights-light": {
    "filename": "DCR-TOOLS_Social-Insights-Light_v4.zip",
    "version": "4",
    "bytes": 137646,
    "sha256": "0d55e0c84edab006924be0dac9a4b70acdf08b0b073f1233921fac1eae79e023",
    "files": [
      {
        "path": "Social_Insights_Light_v4.xlsx",
        "bytes": 142115,
        "icon": "table_chart",
        "description": {
          "de": "Excel-Arbeitsmappe mit Beispieldaten und integrierter Anleitung",
          "en": "Excel workbook with sample data and built-in guide"
        }
      },
      {
        "path": "Social-Insights-Light-Anleitung.html",
        "bytes": 11921,
        "icon": "description",
        "description": {
          "de": "Deutsche HTML-Anleitung",
          "en": "German HTML guide"
        }
      },
      {
        "path": "Lizenz.txt",
        "bytes": 1731,
        "icon": "gavel",
        "description": {
          "de": "Lizenzbedingungen",
          "en": "Licence terms"
        }
      }
    ]
  },
  "jahreskalender-a3": {
    "filename": "DCR-TOOLS_Jahreskalender-A3_v1.1.2.zip",
    "version": "1.1.2",
    "bytes": 8040,
    "sha256": "2d2cb2839d20500e39fc12ed44f3f6e07ef30d3324d40efa0ca716375b01d78c",
    "files": [
      {
        "path": "DCR-TOOLS_Jahreskalender-A3.idjs",
        "bytes": 6784,
        "icon": "code",
        "description": {
          "de": "UXP-Skript für Adobe InDesign",
          "en": "UXP script for Adobe InDesign"
        }
      },
      {
        "path": "Jahreskalender-A3-Anleitung.html",
        "bytes": 10863,
        "icon": "description",
        "description": {
          "de": "Deutsche HTML-Anleitung",
          "en": "German HTML guide"
        }
      },
      {
        "path": "Lizenz.txt",
        "bytes": 1578,
        "icon": "gavel",
        "description": {
          "de": "Lizenzbedingungen",
          "en": "Licence terms"
        }
      }
    ]
  }
};

/** Formatiert Dateigrößen lokalisiert in binären Kilobyte. */
export function formatPackageSize(bytes: number, language: ShopLanguage): string {
  return `${new Intl.NumberFormat(language === 'de' ? 'de-DE' : 'en-IE', { maximumFractionDigits: 1 }).format(bytes / 1024)} KiB`;
}
