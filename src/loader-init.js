/* src/loader-init.js */

/** Koordiniert die Mindestdauer des statischen Loaders mit dem Angular-Bootstrap. */
class StartupLoader {
  loader = document.getElementById('dcr-site-loader'); // Statischer Loader vor dem Angular-Start.
  root = document.documentElement; // Dokumentwurzel mit Lade- und Sichtbarkeitsklassen.
  minimumElapsed = false; // Freigabe nach der bestehenden Mindestdauer.
  appReady = false; // Freigabe nach erfolgreichem Angular-Bootstrap.
  watchdog = null; // Verhindert einen dauerhaft blockierenden Loader bei Startfehlern.
  finishing = false; // Schutz vor mehrfacher Freigabe der Anwendung.

  /** Startet Mindestdauer und einmalige Beobachtung des Angular-Bootstraps. */
  start() {
    if (!this.loader) {
      this.root.classList.remove('dcr-initial-load', 'dcr-app-hidden');
      return;
    }
    this.restoreAccessibilityPreferences();
    if (!this.shouldShowIntro()) {
      this.revealApp();
      return;
    }
    this.root.classList.add('dcr-initial-load', 'dcr-app-hidden');
    window.addEventListener('dcr:app-ready', this.handleAppReady.bind(this), { once: true });
    window.setTimeout(this.handleMinimumElapsed.bind(this), 3000);
    this.watchdog = window.setTimeout(this.revealApp.bind(this), 12000);
  }

  /** Zeigt das dekorative Intro nur beim ersten regulären Startseitenbesuch pro Tab-Sitzung. */
  shouldShowIntro() {
    if (window.location.pathname !== '/' || window.location.hash) return false;
    const { motion, comfort, contrast } = this.root.dataset;
    if (motion === 'reduced' || motion === 'off' || comfort === 'simple' || contrast === 'high'
      || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      if (window.sessionStorage.getItem('dcr-intro-seen') === '1') return false;
      window.sessionStorage.setItem('dcr-intro-seen', '1');
      return true;
    } catch {
      // Ohne SessionStorage keine erzwungene Wartezeit bei jedem erneuten Aufruf.
      return false;
    }
  }

  /** Übernimmt gespeicherte Motion- und Darstellungspräferenzen bereits vor dem Angular-Start. */
  restoreAccessibilityPreferences() {
    try {
      const saved = JSON.parse(window.localStorage.getItem('dcr-studio-accessibility-v1') ?? 'null');
      if (!saved) return;
      const allowed = {
        motion: ['full', 'reduced', 'off'],
        comfort: ['expressive', 'simple'],
        contrast: ['normal', 'high'],
        colorVision: ['default', 'deuteranopia', 'protanopia', 'tritanopia', 'achromatopsia'],
      };
      for (const [key, values] of Object.entries(allowed)) {
        if (values.includes(saved[key])) this.root.dataset[key] = saved[key];
      }
    } catch {
      // Der Loader bleibt auch ohne verfügbaren LocalStorage funktionsfähig.
    }
  }

  /** Fordert nach dem Angular-Start die kritischen Fonts an und prüft die Freigabe. */
  handleAppReady() {
    this.appReady = true;
    this.requestCriticalFonts();
    this.finish();
  }

  /** Gibt den Loader nach Ablauf der Mindestdauer für den Abschluss frei. */
  handleMinimumElapsed() {
    this.minimumElapsed = true;
    this.finish();
  }

  /** Lädt kritische Textfonts im Hintergrund ohne den Abschluss vom Netz abhängig zu machen. */
  requestCriticalFonts() {
    if (!document.fonts?.load) return;
    void Promise.allSettled([
      document.fonts.load('400 1rem Inter', 'Design Code Repeat'),
      document.fonts.load('700 1rem "JetBrains Mono"', 'INITIALIZING EXPERIENCE'),
    ]);
  }

  /** Fixiert vor der Freigabe die verfügbare Font-Variante ohne späteren Font-Swap. */
  stabilizeFontChoice() {
    if (!document.fonts?.check) return;
    /**
     * Ladezustand der kritischen Schrift für normale Texte.
     */
    const bodyFontReady = document.fonts.check('400 1rem Inter', 'Design Code Repeat');
    /**
     * Ladezustand der kritischen Schrift für technische Beschriftungen.
     */
    const monoFontReady = document.fonts.check('700 1rem "JetBrains Mono"', 'INITIALIZING EXPERIENCE');
    if (!bodyFontReady || !monoFontReady) this.root.classList.add('dcr-critical-font-fallback');
  }

  /** Löst nach beiden Freigaben den Scroll-Lock vor der sichtbaren Anwendung. */
  finish() {
    if (this.finishing || !this.minimumElapsed || !this.appReady) return;
    this.finishing = true;
    this.stabilizeFontChoice();
    this.root.classList.remove('dcr-initial-load');
    window.requestAnimationFrame(this.prepareReveal.bind(this));
  }

  /** Wartet einen weiteren Frame für Scrollbarbreite und endgültigen Font-Umbruch. */
  prepareReveal() {
    window.requestAnimationFrame(this.revealApp.bind(this));
  }

  /** Macht die Anwendung sichtbar und entfernt den abgeschlossenen Loader. */
  revealApp() {
    window.clearTimeout(this.watchdog);
    this.finishing = true;
    this.root.classList.remove('dcr-initial-load', 'dcr-app-hidden');
    this.loader.setAttribute('aria-hidden', 'true');
    this.loader.setAttribute('aria-busy', 'false');
    this.loader.remove();
  }
}

new StartupLoader().start();
