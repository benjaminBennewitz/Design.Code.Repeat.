# DCR//TOOLS – Paketprüfung und geschützte Downloads

## Aktueller Frontend-Stand

Öffentliche WebP-Satzvorschauen und kostenlose Produktdateien (ZIP oder XLSX) werden per HTTP abgerufen, mit ihrer SHA-256-Prüfsumme verglichen und bei Übereinstimmung über eine temporäre Blob-URL gespeichert. Dazu gehören der Nutzenbogen, der Jahreskalender A3 sowie Cyber Analytics Dark und Social Insights Light. HTTPS beziehungsweise localhost ist Voraussetzung für Web Crypto. Die Referenzwerte stehen für WebP in `shop-sample-hashes.data.ts` und für ZIP und XLSX im Paketmanifest `shop-packages.data.ts`. Die kostenpflichtigen ZIPs liegen separat im privaten Archiv. Das Manifest enthält ihre Dateinamen, Größen und Prüfsummen.

## Gratisdateien bereitstellen

Lokal kann `src/assets/downloads/` für Tests verwendet werden. Git ignoriert den Ordner und das Deploy-Skript lässt ihn beim Packen des Browser-Builds aus. Für den Shop liegen die Dateien im Webroot unter `assets/downloads/`. Dateinamen und SHA-256-Werte müssen dem Paketmanifest entsprechen.

Installiere vor dem nächsten Deployment die aktualisierte Version von `scripts/deploy-dcr-server.sh` auf dem Server unter `/usr/local/bin/deploy-dcr-frontend`. Sie schützt `assets/downloads/` vor dem Löschen und Überschreiben beim Spiegeln mit rsync.

Die Dateien kannst du aus dem Projektordner über den vorhandenen SSH-Zugang in ein separates Verzeichnis auf dem Server übertragen. Die folgenden Befehle sind für die Windows-Eingabeaufforderung gedacht. Falls dein Standard-SSH-Key nicht passt, verwende den Key, den du für das bestehende Deployment nutzt.

```cmd
ssh ben@159.195.54.12 "mkdir -p ~/dcr-shop-downloads"
scp "src/assets/downloads/DCR-TOOLS_Nutzenbogen_v0.2.0.zip" "src/assets/downloads/DCR-TOOLS_Jahreskalender-A3_v1.1.1.zip" "src/assets/downloads/Cyber_Analytics_Dark_v8.xlsx" "src/assets/downloads/Social_Insights_Light_v4.xlsx" ben@159.195.54.12:dcr-shop-downloads/
scp "scripts/deploy-dcr-server.sh" ben@159.195.54.12:dcr-shop-downloads/
ssh -t ben@159.195.54.12
```

Auf dem Server die aktualisierte Deploy-Datei installieren und die Gratisdateien bereitstellen.

```bash
sudo install -m 755 ~/dcr-shop-downloads/deploy-dcr-server.sh /usr/local/bin/deploy-dcr-frontend
sudo install -d -o dcr -g dcr -m 755 /home/users/dcr/www/design-code-repeat.de/assets/downloads
sudo install -o dcr -g dcr -m 644 ~/dcr-shop-downloads/DCR-TOOLS_Nutzenbogen_v0.2.0.zip ~/dcr-shop-downloads/DCR-TOOLS_Jahreskalender-A3_v1.1.1.zip ~/dcr-shop-downloads/Cyber_Analytics_Dark_v8.xlsx ~/dcr-shop-downloads/Social_Insights_Light_v4.xlsx /home/users/dcr/www/design-code-repeat.de/assets/downloads/
```

Dateien, die bereits von Git erfasst wurden, einmalig aus dem Index nehmen. Die lokale Kopie bleibt dabei erhalten.

```cmd
git rm -r --cached --ignore-unmatch -- src/assets/downloads/
```

## Spätere Django-Integration

1. ZIP ausschließlich im privaten Storage ablegen. Dateigröße, SHA-256, Manifest und Version serverseitig ermitteln. Archivpfade, erlaubte Dateitypen, Größenlimits und ZIP-Bomben prüfen. Keine ungeprüften Inhalte extrahieren oder ausführen.
2. Optional echte Malwareprüfung z. B. mit lokal betriebenem ClamAV bei Freigabe. Scanstatus (pending/clean/infected/error), geprüfter Hash, Zeitpunkt und Signaturstand speichern. Nur geprüfte, unveränderte Releases freigeben. Bei Fehler oder veralteter Prüfung keine positive Scanmeldung.
3. Vor dem Download serverseitig prüfen: Bestellberechtigung, Zahlung, tatsächliche Bereitstellungsberechtigung, Ablauf, Sperrung, Abruflimit und unveränderte Datei. Token nicht protokollieren, Cache-Control: no-store, Referrer-Policy: no-referrer. Keine öffentliche Storage-URL.
4. Ein authentisierter, CSRF-geschützter POST im bestehenden Bestellkontext kann einen kurzlebigen Download-Grant ausstellen. Die Antwort enthält nur die tatsächlichen Prüfergebnisse; ein mögliches Schema ist `{ integrity: "verified", malware: "clean" | "not_scanned", checked_at, download_url }`. Das ist ein Vorschlag, keine vorhandene API. Bei Fehlern bleibt der Download gesperrt. Keine Scanmeldung, wenn nur Hash/Verfügbarkeit geprüft wurden.
5. Der eigentliche Download-Endpunkt prüft alle Berechtigungen erneut und verbraucht das Abrufkontingent transaktionssicher. Datei streamen, nicht in Angular laden. Keine Weitergabe der ZIP-URL in öffentliche Produktdaten. Native Browser-Speicherfunktion verwenden.
6. UI-Text bei echter Prüfung: „Paket geprüft – keine bekannten Bedrohungen erkannt (Stand …)“. Kein Versprechen vollständiger Schadcodefreiheit; bei fehlendem Scan „Dateiintegrität geprüft“.

Kostenpflichtige Produktpakete benötigen für die Bereitstellung weiterhin das Shop-Backend. Die echte serverseitige Prüfung wird erst mit dem separaten Shop-Backend implementiert.
