/** @file Gemeinsames Icon-Cover für Tools und Produktkonzepte. */

import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Dekorative Produktgrafik mit dem bestehenden Neon-Icon-Design. */
@Component({
  selector: 'dcr-shop-icon-cover',
  template: `
    <div class="shop-card__cover-meta"><span>DCR//TOOLS</span><span>{{ code() }}</span></div>
    <div class="shop-card__glyph"><span class="material-symbols-outlined">{{ icon() }}</span></div>
    <span class="shop-card__cover-label">{{ label() }}</span>
  `,
  styleUrl: './shop-icon-cover.component.scss',
  host: { 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopIconCoverComponent {
  readonly code = input.required<string>();
  readonly icon = input.required<string>();
  readonly label = input.required<string>();
}
