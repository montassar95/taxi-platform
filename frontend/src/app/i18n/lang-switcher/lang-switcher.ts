import { Component, inject } from '@angular/core';
import { NgClass }            from '@angular/common';
import { TranslationService } from '../translation.service';
import { Lang } from '../translations';
 

@Component({
  selector: 'app-lang-switcher',
  standalone: true,
  imports: [NgClass],
  template: `
    <div class="lang-switcher">
      @for (l of langs; track l.code) {
        <button
          [ngClass]="{ active: i18n.currentLang() === l.code }"
          (click)="i18n.setLang(l.code)">
          {{ l.label }}
        </button>
      }
    </div>
  `,
  styles: [`
    .lang-switcher {
      display: flex;
      gap: .35rem;
      align-items: center;
    }
    button {
      background: none;
      border: 1.5px solid rgba(245,166,35,.4);
      border-radius: 20px;
      color: rgba(255,255,255,.7);
      font-size: .78rem;
      font-weight: 600;
      padding: .25rem .65rem;
      cursor: pointer;
      transition: all .2s;
      letter-spacing: .03em;
    }
    button:hover  { border-color: #f5a623; color: #f5a623; }
    button.active { background: #f5a623; border-color: #f5a623; color: #fff; }

    /* Quand la nav est scrollée → texte sombre */
    :host-context(nav.scrolled) button       { color: #555; }
    :host-context(nav.scrolled) button.active{ color: #fff; }
  `],
})
export class LangSwitcherComponent {
  i18n  = inject(TranslationService);
  langs: { code: Lang; label: string }[] = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'ع'  },
  ];
}