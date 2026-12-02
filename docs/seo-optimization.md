# SEO-Optimierung – Dezember 2026

## Enthaltene Änderungen

- Kein fest auf die Startseite verweisender Canonical im CSR-Einstieg. Die SEO-Ausgabe erzeugt Produktions-URLs aus dem Environment ohne Query, Fragment und überflüssigen abschließenden Slash.
- Routenbezogene Metadaten, Open Graph, Social-Bilder, verknüpfte Schema.org-Entitäten; auf nicht indexierbaren Seiten werden Canonical und JSON-LD entfernt. Die Vorschau des Shops bleibt nicht indexierbar.
- Relevante Startseiteninhalte werden direkt durch Angular gerendert. Das dekorative Marquee und das Kontaktformular bleiben verzögert geladen.
- Der geometrische Loader mit drei Sekunden Mindestdauer erscheint nur beim ersten regulären Startseitenbesuch pro Tab-Sitzung. Direktaufrufe, Ankersprünge, gespeicherte Motion-Off-/Reduced-/Simple-/High-Contrast-Einstellungen und die native Reduced-Motion-Einstellung überspringen den Loader. Ein Watchdog entfernt den Overlay-Lock bei einem ausbleibenden Bereitschaftssignal nach zwölf Sekunden; er repariert keinen fehlgeschlagenen Bootstrap.
- Neue Metadaten für die Startseite, das Studio und alle sechs deutschen Leistungsdetailseiten. Die deutsch/englische Umschaltung und die vorhandene Preis-/Leistungslogik bleiben erhalten.
- Optimierte Social-JPEGs im Format 1200 × 630 px. Die Marketing-Originale werden nicht gelöscht, aber über die Asset-Konfiguration vom Build ausgeschlossen.

## Sitemap

`npm run seo:sitemap` generiert `src/sitemap.xml` aus den statischen Angular-Routen, den deutschen Leistungsslugs und der Produktionsdomain. `npm run build` sowie `npm run build:production` rufen die Generierung automatisch auf. Die XML-Datei bleibt eingecheckt, damit ein direkter `ng build` weiterhin funktioniert.

Nicht zu indexierende neue Routen müssen `data: { seoIndex: false }` erhalten und zusätzlich ihre tatsächlichen Robots-Metadaten setzen. Die Sitemap-Markierung allein ist kein Indexierungsschutz. Neue dynamische Routen benötigen eine explizite Generierungsregel. Der Generator bricht bei unbekannten Routenformaten oder Duplikaten ab.

## Lokale Abnahme vor dem Deployment

```bash
npm ci
npm run seo:sitemap
npm run test:ci
npm run build:production
```

Angular-Build und Angular-Unit-Tests konnten in der Arbeitsumgebung nicht ausgeführt werden (fehlende Dependencies, npm-Registry nicht erreichbar). Die veränderten TypeScript-Dateien wurden isoliert transpiliert; Loader- und SEO-Verhalten wurden mit simulierten Browser- und Angular-Schnittstellen geprüft. Diese Prüfungen ersetzen keinen Integrationstest.

Im lokalen Browser insbesondere Sprachwechsel, direkte Leistungs- und Shop-URLs, Startseiten-Anker, horizontale Referenzen, FAQ und Kontakt prüfen. Der erste reguläre Startseitenaufruf pro Tab soll weiterhin das Intro zeigen. Die übrigen direkten Aufrufe dürfen keine künstliche Wartezeit haben. Im Production-Build die Sitemap, Social-Bilder und den Ausschluss der Marketing-Originale prüfen.

## Nach Veröffentlichung

1. Sitemap in der Google Search Console einreichen oder erneut abrufen lassen.
2. Startseite, Website-Check und exemplarische Leistungsseite per URL-Prüfung inklusive gerendertem HTML testen.
3. Strukturierte Daten prüfen. PageSpeed Insights für Startseite und Leistungsdetailseite erneut ausführen. Die tatsächlichen Core Web Vitals und Ranking-Auswirkungen sind nicht vorab bekannt.

## Offene Architekturmaßnahmen

Die Anwendung verwendet weiterhin Client-Side Rendering. Der Patch führt absichtlich weder SSR noch SSG ein. Vor der Migration zu Angular Static Site Generation sind die Angular-22-Abhängigkeiten verfügbar zu machen und der vollständige Build zu testen. Browserabhängige Services (u. a. Storage, Animationen, Scroll-Logik, Text-Reveal, API-Aufrufe) müssen auf Server-Kompatibilität geprüft werden. Der Website-Check darf dabei keine echte API-Abfrage während der statischen Generierung erzwingen. Anschließend statische Routen, Hydration, dynamische Shop-Routen, Apache-Auslieferung und tatsächliche HTTP-404-Antworten separat testen.

Die 404-Route ist bereits clientseitig für unbekannte Leistungsslugs erreichbar; der Apache-SPA-Fallback und damit der HTTP-Status bleiben vorerst unverändert. Auch die routenspezifischen Social-Metadaten werden bislang erst durch JavaScript gesetzt. Crawler ohne JS erhalten die allgemeine Vorschau. Die englische Sprachvariante bleibt auf denselben URLs; daher werden keine hreflang-Verweise auf nicht existierende Sprachrouten gesetzt. Schriftkonvertierung und Icon-Subsetting sind nicht Bestandteil dieses Patches. Der erste Startseitenbesuch kann aufgrund der bewusst erhaltenen Mindestdauer weiterhin den LCP-Zielwert überschreiten.
