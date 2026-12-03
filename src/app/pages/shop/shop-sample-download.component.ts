/** @file Abruf und Integritätsprüfung öffentlicher Shop-Muster. */

import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, inject, input, signal, viewChild } from '@angular/core';
import { FaqDisclosureDirective } from '../../shared/faq-disclosure.directive';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { ShopProduct, shopImage } from './shop-products.data';
import { SHOP_PACKAGES } from './shop-packages.data';
import { SHOP_SAMPLE_HASHES } from './shop-sample-hashes.data';

const COPY = {
  de: {
    title: 'Downloadprüfung',
    checking: 'Datei wird vom Server abgerufen und geprüft …',
    ready: 'Datei erfolgreich geprüft. Du kannst sie jetzt speichern.',
    error: 'Die Datei konnte nicht abgerufen oder verifiziert werden.',
    save: 'Datei speichern', close: 'Schließen', retry: 'Erneut prüfen', help: 'Hilfe beim Download',
    back: 'Zurück zum Download', finish: 'Fertig', report: 'Downloadproblem melden',
    thanks: 'Danke für deinen Download!',
    thanksText: 'Viel Spaß mit dem Nutzenbogen. Entpacke die ZIP-Datei und öffne die HTML-Anleitung für die ersten Schritte in InDesign.',
    downloadStatus: 'Den Status findest du im Downloadverlauf deines Browsers.',
    saveAgain: 'Noch einmal speichern',
    topics: [
      { title: 'Der Download ist nicht sichtbar', text: 'Öffne „Downloads“ im Browsermenü. Dort findest du den Status und den Speicherort. Falls kein Eintrag erscheint, klicke erneut auf „Datei speichern“.' },
      { title: 'Der Browser blockiert die Datei', text: 'Lies den Grund im Downloadverlauf. Bei einer Sicherheitswarnung brich den Download ab und melde mir den angezeigten Wortlaut. Auf einem verwalteten Gerät kann auch eine Richtlinie deiner Organisation greifen. In dem Fall hilft dir die zuständige IT.' },
      { title: 'Die Prüfung schlägt fehl', text: 'Lade die Seite über HTTPS neu und wähle „Erneut prüfen“. Wenn es wieder fehlschlägt, melde den Fehler mit Browser und Produktname.' },
      { title: 'Die ZIP-Datei lässt sich nicht öffnen', text: 'Warte, bis der Browser den Download als abgeschlossen anzeigt. Entpacke die ZIP-Datei über das Kontextmenü im Explorer oder Finder. Bei einem beschädigten Archiv lade die Datei erneut.' },
    ],
  },
  en: {
    title: 'Download verification',
    checking: 'Retrieving and verifying the file …',
    ready: 'The file has been verified and is ready to save.',
    error: 'The file could not be retrieved or verified.',
    save: 'Save file', close: 'Close', retry: 'Try again', help: 'Download help',
    back: 'Back to download', finish: 'Done', report: 'Report a download problem',
    thanks: 'Thanks for downloading!',
    thanksText: 'Enjoy Repeat Sheet. Extract the ZIP and open the HTML guide to get started in InDesign.',
    downloadStatus: 'Check your browser’s download history for the download status.',
    saveAgain: 'Save again',
    topics: [
      { title: 'The download is missing', text: 'Open Downloads from your browser menu to see the status and where the file was saved. If there is no entry, click Save file again.' },
      { title: 'The browser blocks the file', text: 'Check the reason in your download history. If you see a security warning, cancel the download and report the exact wording. An organisation’s policy may apply on managed devices. Contact your IT team if that is the case.' },
      { title: 'Verification fails', text: 'Reload the page over HTTPS and select Try again. If it fails again, report the issue with your browser and product name.' },
      { title: 'The ZIP file will not open', text: 'Wait until the browser shows the download as complete. Extract the ZIP using the context menu in Explorer or Finder. If the archive is corrupt, download it again.' },
    ],
  },
} as const;

/** Prüft die tatsächlich empfangenen Bytes, bevor ein Muster gespeichert werden kann. */
@Component({
  selector: 'dcr-shop-sample-download',
  imports: [RouterLink, FaqDisclosureDirective],
  templateUrl: './shop-sample-download.component.html',
  styleUrl: './shop-sample-download.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopSampleDownloadComponent {
  readonly product = input.required<ShopProduct>();
  readonly label = input.required<string>();
  readonly language = inject(LanguageService).language;
  private readonly injector = inject(Injector);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('verification');
  readonly ui = computed(() => COPY[this.language()]);
  /** Öffentliches Gratispaket oder Layoutmuster einer Produktvorschau. */
  readonly file = computed(() => {
    const product = this.product();
    const pack = SHOP_PACKAGES[product.slug];
    if (product.cents === 0 && pack) {
      return { name: pack.filename, url: `assets/downloads/${pack.filename}`, hash: pack.sha256, type: 'application/zip', format: 'ZIP' };
    }
    return {
      name: `${product.slug}-layout.webp`,
      url: shopImage(product, 'layout'),
      hash: SHOP_SAMPLE_HASHES[product.slug],
      type: 'image/webp',
      format: 'WEBP',
    };
  });
  readonly state = signal<'checking' | 'ready' | 'error'>('checking');
  readonly downloadUrl = signal('');
  readonly view = signal<'download' | 'help' | 'thanks'>('download');
  private readonly previousView = signal<'download' | 'thanks'>('download');
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heading');
  private request?: AbortController;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.cleanup());
  }

  /** Öffnet den nativen Dialog und startet den echten Dateiaufruf. */
  open(): void {
    this.view.set('download');
    this.dialog().nativeElement.showModal();
    void this.verify();
  }

  /** Ruft das öffentliche Muster ohne Cache ab und vergleicht dessen SHA-256-Wert. */
  async verify(): Promise<void> {
    this.cleanup();
    const controller = new AbortController();
    this.request = controller;
    this.state.set('checking');
    const file = this.file();
    try {
      if (!file.hash || !globalThis.crypto?.subtle) throw new Error('Missing integrity reference');
      const response = await fetch(file.url, { cache: 'no-store', credentials: 'same-origin', signal: controller.signal });
      if (!response.ok) throw new Error('Download unavailable');
      const bytes = await response.arrayBuffer();
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      const actual = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
      if (actual !== file.hash) throw new Error('Integrity mismatch');
      if (controller.signal.aborted) return;
      this.downloadUrl.set(URL.createObjectURL(new Blob([bytes], { type: file.type })));
      this.state.set('ready');
    } catch {
      if (!controller.signal.aborted) this.state.set('error');
    }
  }

  /** Wechselt zur Downloadhilfe und merkt sich die zuvor geöffnete Ansicht. */
  showHelp(): void {
    this.previousView.set(this.view() === 'thanks' ? 'thanks' : 'download');
    this.changeView('help');
  }

  /** Führt von der Hilfe zum letzten Downloadzustand zurück. */
  closeHelp(): void {
    this.changeView(this.previousView());
  }

  /** Zeigt nach dem Klick den Danke-Bildschirm des kostenlosen ZIP-Downloads. */
  downloadStarted(): void {
    if (this.file().format === 'ZIP') this.changeView('thanks');
  }

  /** Platziert den Tastaturfokus auf der Überschrift der gewählten Ansicht. */
  private changeView(view: 'download' | 'help' | 'thanks'): void {
    this.view.set(view);
    afterNextRender(() => {
      if (this.dialog().nativeElement.open) this.heading().nativeElement.focus();
    }, { injector: this.injector });
  }

  /** Bricht offene Abrufe ab und gibt temporäre Objekt-URLs wieder frei. */
  cleanup(): void {
    this.request?.abort();
    this.request = undefined;
    if (this.downloadUrl()) URL.revokeObjectURL(this.downloadUrl());
    this.downloadUrl.set('');
  }
}
