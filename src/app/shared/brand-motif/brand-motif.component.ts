/* src/app/shared/brand-motif/brand-motif.component.ts */
import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';

/** Kapselt die geometrischen CI-Motive und pausiert ihre Bewegung außerhalb des sichtbaren Bereichs. */
@Component({
  selector: 'dcr-brand-motif',
  standalone: true,
  templateUrl: './brand-motif.component.html',
  styleUrl: './brand-motif.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class.is-visible]': 'isVisible()',
  },
})
export class BrandMotifComponent {
  /** Aktiviert CSS-Animationen ausschließlich bei sichtbarem Host. */
  protected readonly isVisible = signal(false);
  private readonly hostRef = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  /** Registriert den Browser-Observer erst nach dem Rendern und räumt ihn beim Verlassen auf. */
  constructor() {
    afterNextRender(() => this.observeVisibility());
  }

  /** Ohne IntersectionObserver bleibt das Motiv bewusst statisch. */
  private observeVisibility(): void {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => this.isVisible.set(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0 },
    );
    observer.observe(this.hostRef.nativeElement);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
