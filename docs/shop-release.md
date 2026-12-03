# DCR//TOOLS – Shop-Freigabe

## Öffentliche Vorankündigung

In `src/environments/environment.ts` und `src/environments/environment.production.ts` steht `shop.enabled` auf `false`.

- Hauptnavigation, Footer, Katalog und Produktdetails kennzeichnen den Shop als angekündigt (DE/EN).
- Katalog, Filter, Produktdetails, Medien, öffentliche Satzvorschauen und der kostenlose Nutzenbogen als ZIP und individuelle Anfragen bleiben erreichbar.
- Preise kostenpflichtiger Produkte sind geplante Preise; Bestellbuttons sind deaktiviert.
- Checkout, Bestellstatus, Widerruf sowie Shop-AGB und Widerrufsbelehrung (bisher Entwürfe) werden über einen Router-Guard zum Katalog umgeleitet.
- Der Produktsupport ist bereits erreichbar und versendet Meldungen über die vorhandene Kontakt-API. Allgemeine Fragen gehen weiterhin über das Kontaktformular.
- Katalog und Produktdetails erhalten clientseitig `noindex, follow`. Die Produktions-Sitemap enthält keine Shop-Routen.
- Die öffentliche Datenschutzerklärung beschreibt den jeweiligen Freigabestand. Das vorhandene Impressum und die allgemeinen Datenschutzhinweise bleiben erreichbar.

## Weiterentwicklung und späterer Launch

Lokal kann `shop.enabled` in `environment.ts` auf `true` gesetzt werden, um die bestehenden Demo-Abläufe zu testen. Das Produktions-Flag bleibt dabei `false`.

**Achtung:** `true` ist keine funktionsfähige Zahlungs- oder Shop-Integration. Die bestehenden Checkout-, Bestell- und Widerrufsabläufe sind weiterhin Simulationen. Vor der Produktionsfreigabe müssen API, Bestellungen, Zahlungen, Lizenz-/Downloadberechtigungen, Rechnungen, Produktsupport und rechtliche Dokumente fertiggestellt und geprüft werden. Der Router-Guard ist ausschließlich eine Frontend-Freigabe und kein Sicherheitsmechanismus für das Backend; alle Transaktionen und Berechtigungen müssen serverseitig kontrolliert werden.

Bei aktivierter Produktionsfreigabe werden Katalog und Produktdetails indexierbar und automatisch in die Sitemap aufgenommen. Transaktions-, Support- und rechtliche Shop-Routen bleiben außerhalb der Sitemap. Die bestehende CSR-Architektur setzt robots-Metadaten erst nach dem Angular-Start; die Sitemap ist kein Indexierungsschutz.

## Prüfung vor Deployment

```bash
npm run test:ci
npm run build:production
```

Direktaufrufe von `/shop`, `/shop/product/year-grid`, `/shop/product/repeat-sheet`, `/shop/product/text-formatting`, `/shop/checkout/year-grid`, `/shop/order/year-grid`, `/shop/support?type=bug`, `/shop/widerruf`, `/shop/agb` und `/shop/widerrufsbelehrung` kontrollieren. Katalog, Produktdetails und Produktsupport müssen erreichbar sein. Kauf-, Widerrufs- und Shop-Rechtsseiten leiten bei deaktivierter Freigabe auf `/shop` um. Sprachwechsel und beide Themes prüfen, kostenlosen ZIP-Download testen. `src/sitemap.xml` muss im Vorschau-Modus weiterhin 17 URLs ohne Shop enthalten.
