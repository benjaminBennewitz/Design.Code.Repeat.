/** @file Gestaltetes Auswahlfeld für reaktive Formulare und direkte Wertbindung. */

import {
  ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender,
  computed, forwardRef, inject, input, output, signal, viewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/** Ein lokalisierter Eintrag mit einem stabilen Formularwert. */
export interface SelectFieldOption {
  readonly value: string;
  readonly label: string;
}

/** Stellt eine tastaturbedienbare Einfachauswahl im DCR-Design bereit. */
@Component({
  selector: 'dcr-select-field',
  templateUrl: './select-field.component.html',
  styleUrl: './select-field.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => SelectFieldComponent),
    multi: true,
  }],
})
export class SelectFieldComponent implements ControlValueAccessor {
  private readonly injector = inject(Injector);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');
  private readonly formValue = signal('');
  private readonly formDisabled = signal(false);
  private search = '';
  private searchAt = 0;
  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;

  readonly controlId = input.required<string>();
  readonly fieldName = input('');
  readonly label = input.required<string>();
  readonly options = input.required<readonly SelectFieldOption[]>();
  readonly selection = input<string>();
  readonly disabled = input(false);
  readonly requiredField = input(false);
  readonly error = input('');
  readonly selectionChange = output<string>();
  readonly open = signal(false);
  readonly above = signal(false);
  readonly active = signal(0);
  readonly value = computed(() => this.selection() ?? this.formValue());
  readonly displayValue = computed(() => this.options().find(option => option.value === this.value())?.label ?? '');
  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  readonly listId = computed(() => this.controlId() + '-list');
  readonly errorId = computed(() => this.controlId() + '-error');

  /** Übernimmt externe Änderungen aus einem Angular-Formular. */
  writeValue(value: string | null): void {
    this.formValue.set(value ?? '');
  }

  /** Registriert den Rückruf für geänderte Formularwerte. */
  registerOnChange(callback: (value: string) => void): void {
    this.onChange = callback;
  }

  /** Registriert den Rückruf für berührte Formularfelder. */
  registerOnTouched(callback: () => void): void {
    this.onTouched = callback;
  }

  /** Spiegelt den Formularzustand auf den Schalter. */
  setDisabledState(disabled: boolean): void {
    this.formDisabled.set(disabled);
    if (disabled) this.open.set(false);
  }

  /** Öffnet oder schließt die Liste per Klick oder nativer Button-Aktivierung. */
  toggle(): void {
    if (this.open()) this.open.set(false);
    else this.openList();
  }

  /** Schließt die Liste beim Verlassen und markiert das Feld als benutzt. */
  blur(): void {
    this.open.set(false);
    this.onTouched();
  }

  /** Übernimmt einen sichtbaren Eintrag per Tastatur oder Zeiger. */
  choose(index: number): void {
    const option = this.options()[index];
    if (!option || this.isDisabled()) return;
    this.open.set(false);
    if (option.value === this.value()) return;
    this.formValue.set(option.value);
    this.onChange(option.value);
    this.selectionChange.emit(option.value);
  }

  /** Bedient Navigation, Auswahl und Buchstabensuche am fokussierten Schalter. */
  keyDown(event: KeyboardEvent): void {
    if (this.isDisabled() || event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        if (this.open()) this.activate(this.active() + (event.key === 'ArrowDown' ? 1 : -1));
        else this.openList();
        return;
      case 'Home':
      case 'End':
        if (this.open()) {
          event.preventDefault();
          this.activate(event.key === 'Home' ? 0 : this.options().length - 1);
        }
        return;
      case 'Enter':
      case ' ':
        if (this.open()) {
          event.preventDefault();
          this.choose(this.active());
        }
        return;
      case 'Escape':
        if (this.open()) {
          event.preventDefault();
          event.stopPropagation();
          this.open.set(false);
        }
        return;
      default:
        if (event.key.length === 1) this.findOption(event);
    }
  }

  /** Liefert eine stabile DOM-ID für ARIA-Bezüge innerhalb derselben Liste. */
  optionId(index: number): string {
    return this.listId() + '-' + index;
  }

  /** Positioniert die Liste und markiert den aktuellen Wert für die Tastatur. */
  private openList(): void {
    if (this.isDisabled() || !this.options().length) return;
    const element = this.trigger().nativeElement;
    const bounds = element.getBoundingClientRect();
    const below = element.ownerDocument.documentElement.clientHeight - bounds.bottom;
    this.above.set(below < 190 && bounds.top > below);
    this.open.set(true);
    this.search = '';
    this.activate(Math.max(0, this.options().findIndex(option => option.value === this.value())));
  }

  /** Begrenzt die Markierung und scrollt nur den Inhalt der geöffneten Liste. */
  private activate(index: number): void {
    this.active.set(Math.min(Math.max(0, index), this.options().length - 1));
    afterNextRender(() => {
      const list = this.list()?.nativeElement;
      const item = list?.children.item(this.active()) as HTMLElement | null | undefined;
      if (!list || !item) return;
      if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop;
      else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
        list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
      }
    }, { injector: this.injector });
  }

  /** Springt während der Texteingabe zum ersten Eintrag mit passendem Beginn. */
  private findOption(event: KeyboardEvent): void {
    event.preventDefault();
    if (!this.open()) this.openList();
    const now = event.timeStamp;
    this.search = (now - this.searchAt < 700 ? this.search : '') + event.key.toLocaleLowerCase();
    this.searchAt = now;
    const index = this.options().findIndex(option => option.label.toLocaleLowerCase().startsWith(this.search));
    if (index >= 0) this.activate(index);
  }
}
