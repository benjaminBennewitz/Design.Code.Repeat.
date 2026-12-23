# DCR//TOOLS – Paketprüfung und Downloads

## Öffentliche Layoutmuster
WebP-Satzvorschauen für kostenpflichtige Produkte werden weiterhin per HTTP abgerufen, clientseitig mit ihrem SHA-256-Referenzwert verglichen und über eine temporäre Blob-URL gespeichert. Dazu gehört ausschließlich die Layoutvorschau, nicht das Produktpaket.

## Gratisprodukte
Nutzenbogen, Jahreskalender A3, Cyber Analytics Dark und Social Insights Light werden als ZIP-Dateien über die Infrastructure API ausgeliefert. Im bestehenden Prüfmodal ruft Angular zuerst den versionierten Prüf-Endpunkt auf:

```text
GET /api/downloads/<produkt>/<version>/check/
GET /api/downloads/<produkt>/<version>/
```

Der erste Abruf prüft Freigabe, Größe und SHA-256 auf dem Server. Angular vergleicht die zurückgegebenen Metadaten mit `shop-packages.data.ts`. Die Datei wird erst durch Klick auf „Datei speichern“ nativ heruntergeladen. Der Server prüft erneut und speichert dann einen Downloadstart. Kein vollständiger Paketabruf im Browser bei der Vorprüfung; keine clientseitige Zählung.

Die statischen Produktdaten im Frontend enthalten Dateiname, Version, Größe und SHA-256, aber keinen öffentlich erreichbaren Speicherpfad. Die Dateien werden mandantengetrennt außerhalb des Webroots bereitgestellt. Genaue Serveranleitung siehe Backend `docs/downloads.md`.

Das lokale Angular-Proxy-Setup leitet `/api` an das lokale Backend weiter. Für lokale Tests dort die vier Archive in `private-downloads` installieren und `register_freebies` aufrufen. Produkt-ZIPs nicht mehr in Angular `src/assets/downloads/` ablegen. Der Ordner bleibt von Git, Angular-Build und Deployment ausgeschlossen, um versehentliche Veröffentlichung zu verhindern. Die aktualisierte .htaccess sperrt alte öffentliche Server-URLs; nach erfolgreichem Frontend-Deployment die Sperre am produktiven VHost verifizieren.

Der Backend-Zähler erfasst gestartete Abrufe, nicht zwingend abgeschlossene Übertragungen oder einzigartige Besucher. Eine Paketintegritätsprüfung ist kein Malware-Scan.

## Kostenpflichtige Pakete
Die kostenpflichtigen ZIPs bleiben separat im privaten Archiv. Die Gratis-Endpunkte verweigern den Abruf von kostenpflichtigen Releases auch bei Kenntnis von Produkt-ID und Version. Die spätere Bestellintegration muss separate, berechtigungsgeprüfte und ggf. kurzlebige Downloadzugänge bereitstellen. Sie ist noch nicht implementiert.
