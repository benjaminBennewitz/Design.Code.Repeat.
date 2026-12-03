/** @file Regressionstests für die Produktdaten und Bundle-Zuordnung. */
import { SHOP_PRODUCTS, formatShopPrice, shopBundleProducts, shopImage } from './shop-products.data';
import { SHOP_CONCEPTS } from './shop-roadmap.data';
import { SHOP_PACKAGES } from './shop-packages.data';
import { SHOP_SAMPLE_HASHES } from './shop-sample-hashes.data';

describe('Shop-Produktdaten', () => {
  it('führt Textformatierung genau einmal als reguläres Produkt', () => {
    const product = SHOP_PRODUCTS.find(item => item.slug === 'text-formatting')!;
    expect(product.code).toBe('ID/004');
    expect(product.cents).toBe(490);
    expect(product.icon).toBe('format_paint');
    expect(product.category).toBe('indesign');
    expect(SHOP_CONCEPTS.some(item => item.code === product.code)).toBe(false);
    expect(new Set([...SHOP_PRODUCTS, ...SHOP_CONCEPTS].map(item => item.code)).size).toBe(SHOP_PRODUCTS.length + SHOP_CONCEPTS.length);
  });

  it('berechnet das Kalender-Komplettpaket weiterhin nur aus drei Kalendern', () => {
    const bundle = SHOP_PRODUCTS.find(item => item.slug === 'calendar-bundle')!;
    const members = shopBundleProducts(bundle.slug);
    expect(members.map(item => item.slug)).toEqual(['year-grid', 'year-at-a-glance', 'weekly-planner']);
    expect(members.reduce((sum, item) => sum + item.cents, 0) - bundle.cents).toBe(980);
  });

  it('liefert für Textformatierung lokalisierte Anleitungen und ein Satzbeispiel', () => {
    const product = SHOP_PRODUCTS.find(item => item.slug === 'text-formatting')!;
    for (const language of ['de', 'en'] as const) {
      expect(product.copy[language].quickStart?.steps.length).toBe(4);
      expect(product.copy[language].comparison?.alt).toBeTruthy();
      expect(product.copy[language].comparison?.caption).toBeTruthy();
    }
    expect(shopImage(product, 'layout')).toBe('assets/images/shop/text-formatting-layout.webp');
    expect(SHOP_SAMPLE_HASHES[product.slug]).toMatch(/^[a-f0-9]{64}$/);
    expect(formatShopPrice(product.cents, 'de')).toContain('4,90');
  });

  it('verweist auf das tatsächliche Paket v0.1.9 ohne öffentliche ZIP-Adresse', () => {
    const pack = SHOP_PACKAGES['text-formatting']!;
    expect(pack.version).toBe('0.1.9');
    expect(pack.filename).toBe('DCR-TOOLS_Textformatierung_v0.1.9.zip');
    expect(pack.files.length).toBe(8);
    expect(pack.sha256).toMatch(/^[a-f0-9]{64}$/);
    expect(pack.files.filter(file => file.path.endsWith('.idml')).length).toBe(3);
  });
});
