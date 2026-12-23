/* src/app/core/data/studio-content/legal.de.ts */
import { environment } from '../../../../environments/environment';
import type { StudioContent } from '../../models/studio.models';

/**
 * Deutsche Inhalte für rechtliche Seiten.
 */
export const DE_LEGAL_CONTENT: Pick<StudioContent, 'legal'> = {
  legal: {
    noticeSeo: {
      title: 'Impressum | Design. Code. Repeat.',
      description: 'Impressum von Design. Code. Repeat.',
      keywords: ['Impressum'],
    },
    privacySeo: {
      title: 'Datenschutz | Design. Code. Repeat.',
      description: 'Datenschutzhinweise für die Website, das Kontaktformular und den freiwilligen Website-Check von Design. Code. Repeat.',
      keywords: ['Datenschutz'],
    },
    noticeTitle: 'Impressum',
    noticeSections: [
      {
        title: 'Angaben gemäß § 5 DDG',
        lines: [
          'Design. Code. Repeat.',
          'Benjamin Bennewitz',
          'c/o',
          'Linzer Straße 45',
          '53604 Bad Honnef',
          'Deutschland',
        ],
      },
      {
        title: 'Kontakt',
        lines: [
          'E-Mail: kontakt@design-code-repeat.de',
          'Telefon: +49 162 9038166',
          'Weitere schnelle Kontaktaufnahme: Kontaktformular im Bereich Kontakt',
        ],
      },
      {
        title: 'Haftung für Inhalte und Links',
        lines: [
          'Die Inhalte dieser Website werden mit Sorgfalt erstellt. Für externe Links wird keine Haftung übernommen; für deren Inhalte sind ausschließlich die jeweiligen Betreiber verantwortlich.',
        ],
      },
    ],
    privacyTitle: 'Datenschutz',
    privacySections: [
      {
        title: 'Verantwortlicher',
        paragraphs: [
          'Verantwortlich für die Verarbeitung personenbezogener Daten ist Benjamin Bennewitz, Design. Code. Repeat., c/o Linzer Straße 45, 53604 Bad Honnef, Deutschland. Kontakt: kontakt@design-code-repeat.de, Telefon: +49 162 9038166.',
        ],
      },
      {
        title: 'Grundsatz und Rechtsgrundlagen',
        paragraphs: [
          'Es werden keine Analyse-, Marketing- oder Trackingprofile erstellt. Personenbezogene Daten werden nur verarbeitet, soweit dies für den technischen Betrieb der Website, die Sicherheit oder die Bearbeitung einer von dir ausgelösten Kontaktaufnahme erforderlich ist.',
          'Kontaktanfragen zu möglichen oder bestehenden Leistungen werden gemäß Art. 6 Abs. 1 lit. b DSGVO zur Durchführung vorvertraglicher Maßnahmen beziehungsweise zur Vertragskommunikation verarbeitet. Soweit eine Verarbeitung für den sicheren und stabilen technischen Betrieb erforderlich ist, erfolgt sie gemäß Art. 6 Abs. 1 lit. f DSGVO auf Grundlage des berechtigten Interesses an einer sicheren, funktionsfähigen Website und Infrastruktur.',
        ],
      },
      {
        title: 'Kontaktformular und Infrastructure API',
        paragraphs: [
          'Wenn du das Kontaktformular nutzt, werden Name, E-Mail-Adresse, optional Unternehmen/Organisation, gewähltes Thema und Nachricht verarbeitet, um deine Anfrage zu bearbeiten. Unternehmen und Thema dienen der Einordnung der Anfrage und werden für die Übermittlung in die Nachricht integriert. An die zentrale Same-Origin Infrastructure API werden ausschließlich Name, E-Mail-Adresse, Nachricht und das technische Honeypot-Feld übermittelt.',
          'Vor dem Versand wird über /api/csrf/ ein technisch notwendiger CSRF-Schutz aufgebaut. Dabei setzt der Server einen Secure-, HttpOnly- und SameSite=Lax-Cookie und liefert zusätzlich einen CSRF-Token für den nachfolgenden Request. Die API nutzt außerdem serverseitige Validierung, Honeypot-Schutz und Rate Limiting. Diese Mechanismen dienen ausschließlich der Sicherheit und Missbrauchsabwehr.',
          'Erfolgreiche Anfragen werden über die eigene Server- und Mailinfrastruktur an kontakt@design-code-repeat.de zugestellt. Die Angaben werden nicht für Werbung, Newsletter oder Profilbildung verwendet.',
        ],
      },
      {
        title: 'Website-Check mit Google PageSpeed Insights',
        paragraphs: [
          'Wenn du den optionalen Website-Check ausdrücklich startest, wird die von dir eingegebene öffentliche Seiten-URL zur Durchführung der Lighthouse-Messung an die Google PageSpeed Insights API übertragen. Google kann dabei weitere technische Daten im Rahmen seines Dienstes verarbeiten. Gib keine geheimen Links, Zugangsdaten oder vertraulichen URL-Parameter ein.',
          'Der Server speichert den kompakten Messbericht unter einem nicht rückrechenbaren Cache-Schlüssel für bis zu 24 Stunden und erfasst pseudonymisierte, zeitlich begrenzte IP-basierte Kontingentzähler zur Missbrauchsabwehr. Der vollständige Google-Rohbericht und die IP-Adresse werden nicht in der Audit-Anwendung dauerhaft gespeichert. Die technische Verarbeitung dient der aktiv angeforderten Prüfung und dem sicheren Betrieb (Art. 6 Abs. 1 lit. f DSGVO).',
          'Der Website-Check ist freiwillig. Ohne das Starten einer Prüfung wird keine zu analysierende URL an Google übermittelt. Weitere Informationen zur Datenverarbeitung durch Google bietet die Datenschutzerklärung von Google unter policies.google.com/privacy.',
        ],
      },
      {
        title: 'DCR//TOOLS – kostenlose Downloads',
        paragraphs: [
          'Kostenlose Produktdateien werden über die eigene Infrastructure API bereitgestellt. Bei einem gestarteten Dateiabruf werden Produkt, Version und Zeitpunkt in einer serverseitigen Statistik erfasst. Eine Integritätsprüfung allein zählt nicht als Download. In dieser Statistik werden weder IP-Adresse noch Nutzerkennung, Cookies oder personenbezogene Profile gespeichert.',
          'Zum Schutz vor Missbrauch wird die IP-Adresse für kurzfristige pseudonymisierte Kontingentzähler im serverseitigen Cache verwendet. Die Zähler laufen nach dem jeweiligen Minutenfenster ab. Die allgemeinen Hinweise zu technischen Serverprotokollen bleiben unberührt.',
        ],
      },
      {
        title: 'DCR//TOOLS – Shop-Vorschau',
        paragraphs: environment.shop.enabled ? [
          'Der Shop befindet sich in der Vorschau. Die Eingaben in der simulierten Bestellung und Widerrufsfunktion werden ausschließlich im jeweiligen Formular im Browser verarbeitet und nicht an ein Shop-Backend übermittelt oder dauerhaft gespeichert. Bitte verwende ausschließlich Beispieldaten. Es werden keine Bestellungen, Zahlungen oder Widerrufe ausgelöst.',
          'Individuelle Anfragen aus dem Shop werden über das bestehende Kontaktformular bearbeitet. Die dafür geltenden Datenschutzhinweise sind oben beschrieben. Sobald eine echte Bestellabwicklung eingerichtet ist, werden diese Hinweise vor Verkaufsbeginn um die tatsächliche Verarbeitung von Bestell-, Zahlungs-, Rechnungs- und Downloaddaten sowie Widerrufen ergänzt.',
          'Das Supportformular bereitet einen E-Mail-Entwurf lokal im Browser vor. Es erfolgt keine automatische Übermittlung oder Speicherung im Shop. Beim Öffnen des Entwurfs werden die Eingaben an dein E-Mail-Programm übergeben. Erst wenn du die Nachricht absendest, erhalten wir die von dir gewählten Angaben und gegebenenfalls Anhänge zur Bearbeitung deiner Anfrage. Die Hinweise zur direkten Kontaktaufnahme per E-Mail gelten entsprechend.',
        ] : [
          'DCR//TOOLS wird als Produktvorschau veröffentlicht. Bestellung, Zahlung und Widerruf sind noch nicht freigeschaltet. Produktmeldungen werden über den Kontaktservice verarbeitet. Öffentliche Produktmedien sind frei zugänglich. Kostenlose Produkte kannst du ohne Kundenkonto herunterladen.',
          'Allgemeine und individuelle Anfragen aus dem Shop werden über das bestehende Kontaktformular bearbeitet. Die dafür geltenden Datenschutzhinweise sind oben beschrieben. Vor Verkaufsbeginn wird diese Datenschutzerklärung um die tatsächliche Verarbeitung von Bestell-, Zahlungs-, Rechnungs- und Downloaddaten sowie Widerrufen ergänzt.',
        ],
      },
      {
        title: 'Direkte Kontaktaufnahme per E-Mail',
        paragraphs: [
          'Wenn du direkt per E-Mail Kontakt aufnimmst, werden Absenderadresse, Nachrichteninhalt und die dabei technisch anfallenden Mail-Metadaten verarbeitet, soweit dies zur Bearbeitung und Beantwortung deiner Anfrage erforderlich ist. Sensible Unterlagen sollten im Erstkontakt nicht unverschlüsselt versendet werden.',
        ],
      },
      {
        title: 'Lokale Speicherung und notwendige Cookies',
        paragraphs: [
          'Die Website kann lokal in deinem Browser speichern, dass Datenschutz-/Cookie-Einstellungen bestätigt wurden. Diese Information bleibt auf deinem Gerät und wird nicht für Tracking verwendet.',
          'Für das Kontaktformular wird ein technisch notwendiger CSRF-Cookie eingesetzt. Er dient ausschließlich dem Schutz vor Cross-Site-Request-Forgery und kann wegen HttpOnly nicht durch JavaScript ausgelesen werden.',
        ],
      },
      {
        title: 'Hosting und Serverbetrieb',
        paragraphs: [
          'Die Website sowie die serverseitige Infrastructure API werden auf angemieteter Serverinfrastruktur der netcup GmbH, Emmy-Noether-Straße 10, 76131 Karlsruhe, Deutschland, betrieben. Dabei können technisch erforderliche Verbindungsdaten verarbeitet werden. Der Server, die Webanwendung und die Maildienste werden innerhalb dieser Infrastruktur eigenständig administriert.',
        ],
      },
      {
        title: 'Server-Logs',
        paragraphs: [
          'Beim Aufruf der Website können technisch erforderliche Server-Logdaten verarbeitet werden, zum Beispiel IP-Adresse, Zeitpunkt des Abrufs, angefragte URL, User-Agent und technische Statusinformationen. Diese Daten dienen ausschließlich dem sicheren und stabilen Betrieb, der Missbrauchsabwehr sowie der Fehleranalyse. Formularinhalte und E-Mail-Adressen werden nicht in den technischen API-Logs protokolliert.',
        ],
      },
      {
        title: 'Externe Dienste und Empfänger',
        paragraphs: [
          'Material Symbols, Inter und JetBrains Mono werden lokal ausgeliefert. Die Website bindet keine externen Tracking-Skripte oder Social-Media-Widgets ein. Nur bei ausdrücklichem Start des Website-Checks wird die angegebene URL an Google PageSpeed Insights übertragen.',
          'Personenbezogene Daten werden nur an technische Empfänger weitergegeben, soweit dies für Betrieb, Kommunikation oder gesetzliche Pflichten erforderlich ist. Eine Weitergabe zu Werbezwecken oder ein Verkauf personenbezogener Daten findet nicht statt.',
        ],
      },
      {
        title: 'Speicherdauer',
        paragraphs: [
          'Personenbezogene Daten aus Kontaktanfragen werden nur so lange gespeichert, wie dies für die Bearbeitung, anschließende Kommunikation und gegebenenfalls bestehende gesetzliche Aufbewahrungspflichten erforderlich ist. Technische Logdaten werden nur im Rahmen der für Betrieb, Sicherheit und Fehleranalyse erforderlichen Fristen vorgehalten.',
        ],
      },
      {
        title: 'Deine Rechte',
        paragraphs: [
          'Du hast im Rahmen der gesetzlichen Voraussetzungen insbesondere Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Erteilte Einwilligungen können mit Wirkung für die Zukunft widerrufen werden.',
          'Du hast außerdem das Recht, dich bei einer zuständigen Datenschutzaufsichtsbehörde über die Verarbeitung deiner personenbezogenen Daten zu beschweren. Für Datenschutzanfragen kannst du dich an kontakt@design-code-repeat.de wenden.',
        ],
      },
      {
        title: 'Stand',
        paragraphs: ['Stand dieser Datenschutzhinweise: 25.11.2026.'],
      },
    ],
  },
};
