/** @file Shop-Informationen zu Nutzung, Downloadpaket und persönlichem Support. */

import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { SHOP_COPY } from './shop-copy.data';
import { environment } from '../../../environments/environment';
import { SHOP_RELEASE_COPY } from '../../core/data/shop-release.data';

/** Gemeinsame Informationen für Katalog und Produktdetail. */
@Component({
  selector: 'dcr-shop-information',
  imports: [RouterLink],
  templateUrl: './shop-information.component.html',
  styleUrl: './shop-information.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopInformationComponent {
  private readonly language = inject(LanguageService);

  /** Zeigt die Struktur des geplanten ZIP-Pakets. */
  readonly showPackage = input(true);

  /** Kennzeichnet den Katalog, der zusätzlich einen allgemeinen Überblick erhält. */
  readonly showOverview = input(false);

  /** Öffentlicher Freigabestatus und lokalisierte Vorankündigung. */
  readonly shopEnabled = environment.shop.enabled;
  readonly release = computed(() => SHOP_RELEASE_COPY[this.language.language()]);
  readonly ui = computed(() => SHOP_COPY[this.language.language()]);
}
