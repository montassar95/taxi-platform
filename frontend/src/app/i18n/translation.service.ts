import { Injectable, signal, computed, effect } from '@angular/core';
import { Lang, translations } from './translations';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  // Langue persistée dans localStorage
  private _lang = signal<Lang>(
    (localStorage.getItem('lang') as Lang) ?? 'fr'
  );

  readonly currentLang = this._lang.asReadonly();

  /** Traduit une clé : t('nav.services') */
  readonly t = computed(() => {
    const lang = this._lang();
    return (key: string): string =>
      translations[lang]?.[key] ?? key;
  });

  /** Change la langue + applique RTL si arabe */
  setLang(lang: Lang): void {
    this._lang.set(lang);
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir  = lang === 'ar' ? 'rtl' : 'ltr';
  }

  constructor() {
    // Applique dir/lang au démarrage
    effect(() => {
      const l = this._lang();
      document.documentElement.lang = l;
      document.documentElement.dir  = l === 'ar' ? 'rtl' : 'ltr';
    });
  }
}