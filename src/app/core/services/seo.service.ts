/* src/app/core/services/seo.service.ts */
/**
 * @file SEO-Service für Meta-Daten, Canonical und strukturierte Daten.
 * @description Nutzt die konfigurierte Website-Adresse für kanonische Produktions-URLs und verknüpfte Schema.org-Entitäten.
 */

import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
import { SeoPageContent } from '../models/studio.models';
import { TabTitleService } from './tab-title.service';

/** Kapselt routenabhängige SEO-Ausgabe. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);                                // Dokument für Attribute und Browserzugriffe.
  private readonly meta = inject(Meta);                                        // Angular-Metadatenverwaltung der Seite.
  private readonly tabTitle = inject(TabTitleService);                         // Aktiver Titel und Rückkehrhinweis des Browser-Tabs.
  private readonly structuredDataId = 'dcr-structured-data';                   // Bestehende ID des zentralen JSON-LD-Scripts.
  private readonly configuredSiteUrl = environment.siteUrl.replace(/\/$/, ''); // Konfigurierte Site-Adresse ohne abschließenden Slash.
  private readonly robotsDirective = environment.robots;                       // Umgebungsspezifische Indexierungsregel.

  /**
   * Aktualisiert Titel, Metadaten, Canonical und JSON-LD einer regulären Seite.
   * @param content Routenabhängiger SEO-Inhalt in der aktiven Sprache.
   * @param path Relativer Pfad der Seite.
   * @param type Bisheriger Open-Graph-Seitentyp.
   * @param robots Optionale Indexierungsregel für die aktuelle Route.
   * @param service Optionaler sichtbarer Leistungsinhalt für strukturierte Daten.
   */
  setPage(
    content: SeoPageContent,
    path: string,
    type: 'website' | 'article' = 'website',
    robots: string = this.robotsDirective,
    service?: { readonly title: string; readonly summary: string },
  ): void {
    /**
     * Absolute Seitenadresse für Canonical, Open Graph und strukturierte Daten.
     */
    const url = this.absoluteUrl(path);
    this.tabTitle.setActiveTitle(content.title);
    this.updatePageMeta(content, robots);
    this.updateSocialMeta(content, url, type);
    if (robots.includes('noindex')) {
      this.document.querySelectorAll('link[rel="canonical"]').forEach(link => link.remove());
      this.clearStructuredData();
      return;
    }
    this.setCanonical(url);
    this.setStructuredData(this.pageSchemas(content, url, path, service));
  }

  /**
   * Überträgt Beschreibung und die Indexierungsregel. Redaktionelle Keywords bleiben im Content-Modell.
   * @param content Routenabhängiger SEO-Inhalt.
   * @param robots Indexierungsregel für die aktuelle Route.
   */
  private updatePageMeta(content: SeoPageContent, robots: string): void {
    this.meta.updateTag({ name: 'description', content: content.description });
    this.meta.removeTag('name="keywords"');
    this.meta.updateTag({ name: 'robots', content: robots });
  }

  /**
   * Aktualisiert die bisherigen Open-Graph- und Twitter-Metadaten.
   * @param content Routenabhängiger SEO-Inhalt.
   * @param url Absolute Seitenadresse.
   * @param type Open-Graph-Seitentyp.
   */
  private updateSocialMeta(content: SeoPageContent, url: string, type: 'website' | 'article'): void {
    this.meta.updateTag({ property: 'og:site_name', content: 'Design. Code. Repeat.' });
    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:title', content: content.title });
    this.meta.updateTag({ property: 'og:description', content: content.description });
    const image = this.socialImage(url);
    this.meta.updateTag({ property: 'og:locale', content: this.document.documentElement.lang === 'en' ? 'en_GB' : 'de_DE' });
    this.meta.updateTag({ property: 'og:image', content: image.url });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:image:alt', content: image.alt });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:image', content: image.url });
    this.meta.updateTag({ name: 'twitter:image:alt', content: image.alt });
    this.meta.updateTag({ name: 'twitter:title', content: content.title });
    this.meta.updateTag({ name: 'twitter:description', content: content.description });
  }

  /**
   * Erstellt die bisherigen strukturierten Seitendaten ohne HTML-Interpolation.
   * @param content Routenabhängiger SEO-Inhalt.
   * @param url Absolute Seitenadresse.
   */
  private webPageSchema(content: SeoPageContent, url: string): Record<string, unknown> {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      isPartOf: { '@id': `${this.siteOrigin()}/#website` },
      publisher: { '@id': `${this.siteOrigin()}/#organization` },
      name: content.title,
      description: content.description,
      url,
      inLanguage: this.document.documentElement.lang || 'de',
    };
  }

  /**
   * Setzt noindex für Systemseiten wie 404 und Danke.
   * @param title Gewünschter Dokumenttitel.
   * @param description Beschreibung der Systemseite.
   * @param path Relativer Pfad der Seite.
   */
  setNoIndex(title: string, description: string, path: string): void {
    this.tabTitle.setActiveTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    this.meta.removeTag('name="keywords"');
    this.updateSocialMeta({ title, description, keywords: [] }, this.absoluteUrl(path), 'website');
    this.document.querySelectorAll('link[rel="canonical"]').forEach(link => link.remove());
    this.clearStructuredData();
  }

  /**
   * Erstellt eine absolute URL ohne Tracking-Parameter, Fragmente und abschließenden Slash außer auf der Startseite.
   * @param path Relativer Pfad der Seite.
   */
  private absoluteUrl(path: string): string {
    /**
     * Seitenpfad mit dem erforderlichen führenden Slash.
     */
    const normalized = `/${path.split(/[?#]/, 1)[0].replace(/^\/+|\/+$/g, '')}`;
    return `${this.siteOrigin()}${normalized}`;
  }

  /** Liefert in Produktion immer die konfigurierte Domain, lokal die tatsächliche Entwicklungs-Origin. */
  private siteOrigin(): string {
    /**
     * Origin des realen Dokuments für die absolute Seitenadresse.
     */
    if (environment.production) return this.configuredSiteUrl;
    const documentOrigin = this.document.location?.origin;
    return documentOrigin && documentOrigin !== 'null' ? documentOrigin : this.configuredSiteUrl;
  }

  /**
   * Aktualisiert den Canonical-Link.
   * @param url Absolute Seitenadresse.
   */
  private setCanonical(url: string): void {
    /**
     * Vorhandener oder neu anzulegender Canonical-Link.
     */
    let canonical = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.append(canonical);
    }

    canonical.href = url;
  }

  /**
   * Schreibt kontrollierte JSON-LD-Daten ohne HTML-Interpolation.
   * @param data Kontrollierte JSON-LD-Objekte der Seite.
   */
  private setStructuredData(data: readonly Record<string, unknown>[]): void {
    /**
     * Bereits vorhandenes zentrales JSON-LD-Script.
     */
    const existingScript = this.document.getElementById(this.structuredDataId) as HTMLScriptElement | null;
    /**
     * Für die aktuelle JSON-LD-Ausgabe verwendetes Script-Element.
     */
    const script = existingScript ?? this.document.createElement('script');

    if (!existingScript) {
      script.id = this.structuredDataId;
      script.type = 'application/ld+json';
      this.document.head.append(script);
    }

    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
  }

  /** Entfernt strukturierte Daten bei der Navigation zu nicht indexierbaren Systemseiten. */
  private clearStructuredData(): void {
    this.document.getElementById(this.structuredDataId)?.remove();
  }

  /** Wählt eine vorhandene CI-Grafik für Social-Media-Vorschauen. */
  private socialImage(url: string): { url: string; alt: string } {
    const path = new URL(url).pathname;
    const images: Record<string, [string, string]> = {
      '/website-check': ['website-check', 'CHECK YOUR WEBSITE. – Kostenloser Website-Check'],
      '/leistungen/softwareentwicklung': ['software', 'WORK SMARTER. – Weniger Routine. Mehr Möglichkeiten.'],
      '/leistungen/ui-ux-design': ['design', 'MAKE IT VISIBLE. – Design mit Wiedererkennungswert.'],
    };
    const [file, alt] = images[path] ?? ['default', 'Design. Code. Repeat. – Web, Software, Design und Hosting'];
    return { url: this.absoluteUrl(`/assets/images/social/${file}.jpg`), alt };
  }

  /** Erstellt verknüpfte Unternehmens-, Website-, Seiten- und optionale Leistungsdaten. */
  private pageSchemas(
    content: SeoPageContent,
    url: string,
    path: string,
    service?: { readonly title: string; readonly summary: string },
  ): Record<string, unknown>[] {
    const websiteId = `${this.siteOrigin()}/#website`;
    const organizationId = `${this.siteOrigin()}/#organization`;
    const page = this.webPageSchema(content, url);
    const data: Record<string, unknown>[] = [this.organizationSchema(), page, {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': websiteId,
      url: this.absoluteUrl('/'),
      name: 'Design. Code. Repeat.',
      publisher: { '@id': organizationId },
      inLanguage: this.document.documentElement.lang || 'de',
    }];
    if (service) {
      const serviceId = `${url}#service`;
      page['mainEntity'] = { '@id': serviceId };
      data.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': serviceId,
        url,
        name: service.title,
        serviceType: service.title,
        description: service.summary,
        provider: { '@id': organizationId },
        areaServed: { '@type': 'Country', name: 'Deutschland' },
      });
    }
    const parent = path.startsWith('/leistungen/') ? '/leistungen' : path.startsWith('/referenzen/') ? '/referenzen' : null;
    if (parent) {
      const english = this.document.documentElement.lang === 'en';
      const parentLabel = parent === '/leistungen' ? (english ? 'Services' : 'Leistungen') : (english ? 'References' : 'Referenzen');
      const breadcrumbId = `${url}#breadcrumb`;
      page['breadcrumb'] = { '@id': breadcrumbId };
      data.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: english ? 'Home' : 'Startseite', item: this.absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: parentLabel, item: this.absoluteUrl(parent) },
          { '@type': 'ListItem', position: 3, name: service?.title ?? content.title.split(' | ')[0], item: url },
        ],
      });
    }
    return data;
  }

  /** Schema.org-Entität für das Studio, ohne unbestätigten Publikumsstandort. */
  private organizationSchema(): Record<string, unknown> {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${this.siteOrigin()}/#organization`,
      name: 'Design. Code. Repeat.',
      description: 'Webentwicklung, Softwareentwicklung, Grafikdesign, Wartung und Managed Hosting.',
      url: this.absoluteUrl('/'),
      logo: this.absoluteUrl('/assets/images/ci/DCR-Logo-Vertikal.webp'),
      email: 'kontakt@design-code-repeat.de',
      founder: {
        '@type': 'Person',
        '@id': `${this.siteOrigin()}/#founder`,
        name: 'Benjamin Bennewitz',
        alternateName: 'B²',
        sameAs: ['https://www.linkedin.com/in/benjamin-bennewitz-116a12306'],
      },
      areaServed: { '@type': 'Country', name: 'Deutschland' },
    };
  }
}
