import { Component, signal, HostListener, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LangSwitcherComponent } from '../../i18n/lang-switcher/lang-switcher';
import { TranslationService } from '../../i18n/translation.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [NgClass, RouterLink, RouterLinkActive, LangSwitcherComponent],
  template: `
    <nav [ngClass]="{ scrolled: isScrolled() }">
      <div class="container">
        <img src="images/22.png" alt="CityRide" height="55" />

        <ul class="nav-links" [ngClass]="{ open: menuOpen() }">
          <li><a href="#services"     (click)="closeMenu()">{{ t()('nav.services')   }}</a></li>
          <li><a href="#how-it-works" (click)="closeMenu()">{{ t()('nav.howItWorks') }}</a></li>
          <li><a href="#pricing"      (click)="closeMenu()">{{ t()('nav.pricing')    }}</a></li>
          <li><a href="#testimonials" (click)="closeMenu()">{{ t()('nav.reviews')    }}</a></li>
          <li>
            <a routerLink="/suivi" routerLinkActive="active-link"
               (click)="closeMenu()" class="live-link">
              <span class="live-dot"></span>
              {{ t()('nav.live') }}
            </a>
          </li>
        </ul>

        <div class="nav-actions">
          <!-- Sélecteur de langue -->
          <app-lang-switcher />

          <a class="btn-outline" href="#">{{ t()('nav.login') }}</a>
          <a class="btn-primary" routerLink="/suivi">
            <span class="live-dot-sm"></span> {{ t()('nav.liveTaxis') }}
          </a>
        </div>

        <button class="burger" (click)="toggleMenu()" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  `,
  styles: [`
    nav {
      position: fixed; top: 0; width: 100%; z-index: 1000;
      transition: background .3s, box-shadow .3s;
      padding: 1rem 0;
       
         background: #0000005e;
  
    }
    nav.scrolled {
      background: #faf7f7;
      box-shadow: 0 2px 20px rgba(0,0,0,.12);
    }
    .container {
      max-width: 1200px; margin: 0 auto;
      padding: 0 1.5rem;
      display: flex; align-items: center; gap: 2rem;
    }
    .nav-links {
      display: flex; list-style: none;
      gap: 1.75rem; margin: 0; padding: 0; flex: 1;
    }
    .nav-links a {
      color: rgb(255, 255, 255); text-decoration: none;
   
      font-weight: 500; font-size: .92rem; transition: color .2s;
    }
    nav.scrolled .nav-links a { color: #333; }
    .nav-links a:hover { color: #f5a623; }
    .active-link { color: #f5a623 !important; }

    /* Lien live */
    .live-link {
      display: inline-flex; align-items: center; gap: .45rem;
    }
    .live-dot {
      width: 7px; height: 7px; border-radius: 50%;
      background: #4ade80; display: inline-block;
      animation: pulse 1.5s infinite;
    }
    .live-dot-sm {
      width: 6px; height: 6px; border-radius: 50%;
      background: #4ade80; display: inline-block;
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse {
      0%,100%{ opacity:1; } 50%{ opacity:.3; }
    }

    .nav-actions { display: flex; gap: 1rem; margin-left: auto; }
    .btn-outline {
      padding: .5rem 1.25rem; border: 2px solid #f5a623;
      border-radius: 25px; color: #f5a623; font-weight: 600;
      text-decoration: none; transition: all .2s;
    }
    .btn-outline:hover { background: #f5a623; color: #fff; }
    .btn-primary {
      padding: .5rem 1.25rem; background: #f5a623;
      border-radius: 25px; color: #fff; font-weight: 600;
      text-decoration: none; transition: opacity .2s;
      display: flex; align-items: center; gap: .45rem;
    }
    .btn-primary:hover { opacity: .85; }
    .burger {
      display: none; flex-direction: column; gap: 5px;
      background: none; border: none; cursor: pointer;
    }
    .burger span { display: block; width: 24px; height: 2px; background: #f5a623; }

    @media (max-width: 768px) {
      .nav-links { display: none; }
      .nav-links.open {
        display: flex; flex-direction: column;
        position: absolute; top: 100%; left: 0; right: 0;
        background: #0b0f1e; padding: 1.5rem;
        box-shadow: 0 8px 30px rgba(0,0,0,.3);
      }
      .nav-actions { display: none; }
      .burger { display: flex; }
    }
  `],
})
export class NavbarComponent {
  private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;  // computed signal

  isScrolled = signal(false);
  menuOpen   = signal(false);

  @HostListener('window:scroll')
  onScroll() { this.isScrolled.set(window.scrollY > 50); }

  toggleMenu() { this.menuOpen.update(v => !v); }
  closeMenu()  { this.menuOpen.set(false); }
}