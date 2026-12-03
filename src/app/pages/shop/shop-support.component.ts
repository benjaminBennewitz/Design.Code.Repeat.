/** @file Produktsupport mit Versand über die bestehende Kontakt-API. */

import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { environment } from '../../../environments/environment';
import { ContactApiService } from '../../core/services/contact-api.service';
import { apiErrorMessage } from '../../shared/contact-form/contact-form.errors';
import { trimmedLength } from '../../shared/contact-form/contact-form.validators';
import { LanguageService } from '../../core/services/language.service';
import { SeoService } from '../../core/services/seo.service';
import { SelectFieldComponent } from '../../shared/select-field/select-field.component';
import { SHOP_PRODUCTS } from './shop-products.data';
import { SHOP_PACKAGES } from './shop-packages.data';
import { SUPPORT_COPY, SUPPORT_TYPES, SupportType } from './shop-support.data';

/** Übermittelt produktbezogene Anfragen über den vorhandenen Kontakt-Endpunkt. */
@Component({
  selector: 'dcr-shop-support',
  imports: [ReactiveFormsModule, RouterLink, SelectFieldComponent],
  templateUrl: './shop-support.component.html',
  styleUrls: ['./shop.scss', './shop-support.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShopSupportComponent {
  private readonly builder = inject(FormBuilder).nonNullable;
  private readonly api = inject(ContactApiService);
  private readonly seo = inject(SeoService);
  private readonly params = toSignal(inject(ActivatedRoute).queryParamMap, { requireSync: true });
  private readonly languageService = inject(LanguageService);
  readonly language = this.languageService.language;
  readonly ui = computed(() => SUPPORT_COPY[this.language()]);
  readonly products = SHOP_PRODUCTS;
  readonly types = environment.shop.enabled ? SUPPORT_TYPES : SUPPORT_TYPES.filter(type => type !== 'order');
  readonly typeOptions = computed(() => this.types.map(value => ({ value, label: this.ui().types[value] })));
  readonly productOptions = computed(() => [
    { value: '', label: this.ui().noProduct },
    ...this.products.map(product => ({ value: product.slug, label: `${product.name[this.language()]} (${product.code})` })),
  ]);
  readonly osOptions = computed(() => [
    { value: '', label: this.ui().unknown },
    { value: 'Windows', label: 'Windows' },
    { value: 'macOS', label: 'macOS' },
    { value: 'Other', label: this.ui().otherOs },
  ]);
  readonly submitted = signal(false);
  readonly sending = signal(false);
  readonly sent = signal(false);
  readonly status = signal('');
  readonly website = signal('');
  readonly form = this.builder.group({
    type: this.builder.control<SupportType>('help'),
    product: '',
    name: ['', [Validators.required, Validators.maxLength(80), trimmedLength(2, 80)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    version: ['', Validators.maxLength(40)],
    software: ['', Validators.maxLength(100)],
    os: '',
    order: ['', Validators.maxLength(100)],
    message: ['', [Validators.required, Validators.maxLength(2000)]],
    steps: ['', Validators.maxLength(1000)],
    error: ['', Validators.maxLength(500)],
    privacy: [false, Validators.requiredTrue],
  });
  readonly type = toSignal(this.form.controls.type.valueChanges, { initialValue: 'help' as SupportType });
  readonly technical = computed(() => this.type() === 'bug' || this.type() === 'help');
  readonly transaction = computed(() => environment.shop.enabled && (this.type() === 'order' || this.type() === 'download'));

  /** Übernimmt ausschließlich bekannte Produkte und Anfragearten aus der URL. */
  constructor() {
    effect(() => {
      const params = this.params();
      const product = this.products.find(item => item.slug === params.get('product'));
      const type = this.types.find(item => item === params.get('type')) ?? 'help';
      const version = params.get('version') ?? '';
      this.form.patchValue({ type, product: product?.slug ?? '', version: product && /^[a-zA-Z0-9._-]{1,40}$/.test(version) ? version : SHOP_PACKAGES[product?.slug ?? '']?.version ?? '' });
      this.resetFeedback();
    });
    effect(() => this.seo.setPage({ title: `${this.ui().title} | DCR//TOOLS`, description: this.ui().intro, keywords: [] }, '/shop/support', 'website', 'noindex, follow'));
  }

  /** Ergänzt die bekannte Paketversion bei einem manuellen Produktwechsel. */
  updateProduct(slug: string): void {
    this.form.controls.version.setValue(SHOP_PACKAGES[slug]?.version ?? '');
    this.resetFeedback();
  }

  /** Liefert eine lokalisierte Meldung für ungültige Pflichtfelder. */
  fieldError(field: 'name' | 'email' | 'message' | 'product' | 'privacy'): string {
    const control = this.form.controls[field];
    if (!this.submitted() && !control.touched) return '';
    if (field === 'privacy') return control.invalid ? this.ui().privacyRequired : '';
    if (field === 'product') return this.type() === 'bug' && !control.value ? this.ui().required : '';
    if (typeof control.value === 'string' && !control.value.trim()) return this.ui().required;
    if (control.hasError('email')) return this.ui().invalidEmail;
    return control.invalid ? this.ui().invalid : '';
  }

  /** Setzt die Rückmeldung zurück, wenn eine neue Anfrage begonnen wird. */
  resetFeedback(): void {
    this.status.set('');
    this.sent.set(false);
  }

  /** Validiert und sendet die Produktmeldung über den vorhandenen Kontakttransport. */
  async send(formElement: HTMLFormElement): Promise<void> {
    if (this.sending() || this.sent()) return;
    this.submitted.set(true);
    this.status.set('');
    const invalid = (['product', 'name', 'email', 'message', 'privacy'] as const).find(field => this.fieldError(field));
    if (invalid || this.form.invalid) {
      const control = invalid ? formElement.elements.namedItem(invalid) : formElement.querySelector('.ng-invalid');
      if (control instanceof HTMLElement) control.focus();
      return;
    }
    const value = this.form.getRawValue();
    const ui = this.ui();
    const product = this.products.find(item => item.slug === value.product);
    const lines = [
      'DCR//TOOLS / ' + ui.subject,
      `${ui.type}: ${ui.types[value.type]}`,
      `${ui.product}: ${product?.name[this.language()] ?? ui.noProduct}`,
    ];
    if (this.technical()) {
      lines.push(`${ui.version}: ${value.version.trim() || ui.unknown}`, `${ui.software}: ${value.software.trim() || ui.unknown}`, `${ui.os}: ${value.os || ui.unknown}`);
    }
    if (this.transaction() && value.order.trim()) lines.push(`${ui.order}: ${value.order.trim()}`);
    lines.push('', value.message.trim());
    if (value.type === 'bug') {
      if (value.steps.trim()) lines.push('', `${ui.steps}:`, value.steps.trim());
      if (value.error.trim()) lines.push('', `${ui.error}:`, value.error.trim());
    }
    this.sending.set(true);
    try {
      await this.api.send({
        name: value.name.trim(),
        email: value.email.trim().toLowerCase(),
        message: lines.join('\n'),
        website: this.website(),
      });
      this.form.reset({ type: value.type, product: value.product, version: value.version });
      this.website.set('');
      this.submitted.set(false);
      this.sent.set(true);
    } catch (error) {
      this.status.set(apiErrorMessage(error, this.languageService.content().contactForm.errors));
    } finally {
      this.sending.set(false);
    }
  }
}
