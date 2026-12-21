/** @file Produktdetail mit Medienansicht, Kaufbox und Bundle-Verweisen. */

import { ChangeDetectionStrategy, Component, computed, effect, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { SeoService } from '../../core/services/seo.service';
import { SHOP_PACKAGES, formatPackageSize } from './shop-packages.data';
import { ShopSampleDownloadComponent } from './shop-sample-download.component';
import { SHOP_COPY } from './shop-copy.data';
import { environment } from '../../../environments/environment';
import { SHOP_RELEASE_COPY } from '../../core/data/shop-release.data';
import { ShopInformationComponent } from './shop-information.component';
import { SHOP_PRODUCTS, ShopProduct, formatShopPrice, shopBundleProducts, shopImage } from './shop-products.data';

type MediaView = 'cover' | 'layout';

/** Zeigt die lokalisierte Produktvorschau und verlinkt deren nächsten Schritt. */
@Component({
  selector: 'dcr-shop-product',
  imports: [ShopSampleDownloadComponent, RouterLink, ShopInformationComponent],
  templateUrl: './shop-product.component.html',
  styleUrls: ['./shop.scss', './shop-product.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopProductComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly params = toSignal(this.route.paramMap, { requireSync: true });

  readonly language = inject(LanguageService).language;
  /** Öffentlicher Freigabestatus und lokalisierte Vorankündigung. */
  readonly shopEnabled = environment.shop.enabled;
  readonly release = computed(() => SHOP_RELEASE_COPY[this.language()]);
  readonly ui = computed(() => SHOP_COPY[this.language()]);
  readonly product = computed(() => SHOP_PRODUCTS.find(item => item.slug === this.params().get('slug')));
  readonly packageInfo = computed(() => SHOP_PACKAGES[this.product()?.slug ?? '']);
  readonly packageSize = formatPackageSize;
  readonly copy = computed(() => this.product()?.copy[this.language()]);
  readonly comparison = computed(() => this.copy()?.comparison);
  readonly preview = computed(() => this.copy()?.preview);
  readonly views = computed<readonly MediaView[]>(() => this.comparison() || this.preview() ? ['layout'] : ['cover', 'layout']);
  readonly quickStart = computed(() => this.product()?.copy[this.language()].quickStart ?? { title: this.ui().quickStartTitle, steps: this.ui().quickStart });
  readonly view = linkedSignal<ShopProduct | undefined, MediaView>({
    source: this.product,
    computation: () => 'layout',
  });
  readonly bundle = SHOP_PRODUCTS.find(item => item.category === 'bundle');
  readonly bundleProducts = shopBundleProducts(this.bundle?.slug ?? '');
  readonly savings = computed(() => this.bundleProducts.reduce((sum, product) => sum + product.cents, 0) - (this.bundle?.cents ?? 0));
  readonly image = shopImage;
  readonly price = formatShopPrice;

  constructor() {
    effect(() => {
      const product = this.product();
      this.seo.setPage({
        title: `${product?.name[this.language()] ?? this.ui().missing} | DCR//TOOLS`,
        description: product ? (this.shopEnabled || !product.cents ? product.copy[this.language()].description : `${product.copy[this.language()].description} ${this.release().availableSoon}.`) : this.ui().missingText,
        keywords: product ? [product.name[this.language()], this.ui()[product.category], 'DCR Tools'] : [],
      }, product ? `/shop/product/${product.slug}` : '/shop', 'website', this.shopEnabled && product ? environment.robots : 'noindex, follow');
    });
  }

  /** Benennt die aktuell angezeigte Bildart passend zum Produkt. */
  mediaLabel(view: MediaView): string {
    return this.comparison() ? this.ui().comparison : this.preview() ? this.ui().previewLabel : this.ui()[view];
  }

  /** Wechselt in der vergrößerten Ansicht zwischen den beiden Standbildern. */
  toggleImage(): void {
    if (this.views().length < 2) return;
    this.view.update(view => view === 'cover' ? 'layout' : 'cover');
  }

  /** Bedient die Medienwechsel per Pfeiltaste, solange der Dialog geöffnet ist. */
  onGalleryKey(event: KeyboardEvent): void {
    if (this.views().length < 2 || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
    event.preventDefault();
    this.toggleImage();
  }
}
