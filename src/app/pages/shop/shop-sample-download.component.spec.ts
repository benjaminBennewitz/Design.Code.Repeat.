/** @file Regressionstests für die serverseitige Prüfung kostenloser Produktpakete. */

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageService } from '../../core/services/language.service';
import { SHOP_PACKAGES } from './shop-packages.data';
import { SHOP_PRODUCTS } from './shop-products.data';
import { ShopSampleDownloadComponent } from './shop-sample-download.component';

describe('ShopSampleDownloadComponent', () => {
  const product = SHOP_PRODUCTS.find(item => item.slug === 'cyber-analytics-dark')!;
  const pack = SHOP_PACKAGES[product.slug]!;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ShopSampleDownloadComponent],
      providers: [provideRouter([]), { provide: LanguageService, useValue: { language: signal('de') } }],
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  /** Erstellt das Prüfmodal mit einem konkreten Shop-Produkt. */
  function componentFor(slug: string): ShopSampleDownloadComponent {
    const fixture = TestBed.createComponent(ShopSampleDownloadComponent);
    fixture.componentRef.setInput('product', SHOP_PRODUCTS.find(item => item.slug === slug)!);
    fixture.componentRef.setInput('label', 'Download');
    fixture.detectChanges();
    return fixture.componentInstance;
  }

  /** Simuliert die verifizierten Paketmetadaten des Backends. */
  function verifiedResponse(overrides = {}) {
    return {
      ok: true,
      json: async () => ({
        integrity: 'verified', filename: pack.filename, sha256: pack.sha256,
        version: pack.version, bytes: pack.bytes, ...overrides,
      }),
    };
  }

  it('prüft nur die Metadaten und setzt erst danach den nativen Downloadlink', async () => {
    const component = componentFor(product.slug);
    const fetch = vi.fn().mockResolvedValue(verifiedResponse());
    vi.stubGlobal('fetch', fetch);

    await component.verify();

    const url = `/api/downloads/${product.slug}/${pack.version}/`;
    expect(component.state()).toBe('ready');
    expect(component.file().format).toBe('ZIP');
    expect(component.downloadUrl()).toBe(url);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(url + 'check/', expect.objectContaining({ cache: 'no-store', credentials: 'same-origin' }));
    component.cleanup();
    expect(component.downloadUrl()).toBe('');
  });

  it.each([{ sha256: 'wrong' }, { filename: 'wrong.zip' }, { version: 'wrong' }, { bytes: 0 }])('sperrt den Link bei abweichenden Metadaten %j', async (overrides) => {
    const component = componentFor(product.slug);
    const fetch = vi.fn().mockResolvedValue(verifiedResponse(overrides));
    vi.stubGlobal('fetch', fetch);
    await component.verify();
    expect(component.state()).toBe('error');
    expect(component.downloadUrl()).toBe('');
  });

  it('zeigt einen Fehler, wenn die API die Freigabe verweigert', async () => {
    const component = componentFor(product.slug);
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));
    await component.verify();
    expect(component.state()).toBe('error');
    expect(component.downloadUrl()).toBe('');
  });

  it('verwendet für kostenpflichtige Produkte weiterhin das öffentliche WebP-Muster', () => {
    const component = componentFor('text-formatting');
    expect(component.file().format).toBe('WEBP');
    expect(component.file().url).toBe('assets/images/shop/text-formatting-layout.webp');
    expect(component.file().url).not.toContain('/api/downloads/');
  });
});
