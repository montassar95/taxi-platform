import { Component, computed, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { TranslationService } from '../../i18n/translation.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [NgFor],
  template: `
      <footer>

      <!-- Newsletter bar -->
      <div class="newsletter-bar">
        <div class="container">
          <div class="nl-left">
            <span class="nl-icon">✉️</span>
            <div>
              <h4>{{ t()('footer.nl.title') }}</h4>
              <p>{{ t()('footer.nl.subtitle') }}</p>
            </div>
          </div>
          <div class="nl-form">
            <input type="email" [placeholder]="t()('footer.nl.placeholder')" />
            <button>{{ t()('footer.nl.btn') }}</button>
          </div>
        </div>
      </div>

      <!-- Main footer -->
      <div class="footer-main">
        <div class="container grid">

          <!-- Brand -->
          <div class="col-brand">
            <img src="images/22.png" alt="CityRide" class="logo" />
            <p class="brand-desc">{{ t()('footer.brand.desc') }}</p>

            <div class="socials">
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Twitter/X">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>

            <div class="contact-list">
              <div class="contact-item">
                <span class="c-icon">📞</span>
                <span>+216 71 000 000</span>
              </div>
              <div class="contact-item">
                <span class="c-icon">✉️</span>
                <span>contact&#64;cityride.tn</span>
              </div>
              <div class="contact-item">
                <span class="c-icon">📍</span>
                <span>{{ t()('footer.address') }}</span>
              </div>
            </div>
          </div>

          <!-- Services -->
          <div class="col-links">
            <h4>{{ t()('footer.col.services') }}</h4>
            <ul>
              <li *ngFor="let link of services()">
                <a href="#"><span class="arrow">›</span>{{ link }}</a>
              </li>
            </ul>
          </div>

          <!-- Liens utiles -->
          <div class="col-links">
            <h4>{{ t()('footer.col.useful') }}</h4>
            <ul>
              <li *ngFor="let link of useful()">
                <a href="#"><span class="arrow">›</span>{{ link }}</a>
              </li>
            </ul>
          </div>

          <!-- Articles récents -->
          <div class="col-posts">
            <h4>{{ t()('footer.col.posts') }}</h4>
            <div class="post-list">
              <a href="#" class="post-item" *ngFor="let post of posts()">
                <img [src]="post.img" [alt]="post.title" />
                <div class="post-info">
                  <span class="post-date">📅 {{ post.date }}</span>
                  <span class="post-title">{{ post.title }}</span>
                </div>
              </a>
            </div>
          </div>

        </div>
      </div>

      <!-- Bottom bar -->
      <div class="footer-bottom">
        <div class="container bottom-inner">
          <p [innerHTML]="t()('footer.copy')"></p>
          <div class="payment-icons">
            <span>💳</span><span>🏦</span><span>📱</span>
          </div>
          <div class="legal-links">
            <a href="#">{{ t()('footer.legal1') }}</a>
            <a href="#">{{ t()('footer.legal2') }}</a>
            <a href="#">{{ t()('footer.legal3') }}</a>
          </div>
        </div>
      </div>

    </footer>
  `,
  styles: [`

    /* ── Newsletter bar ── */
    .newsletter-bar {
      background: #f5a623;
      padding: 1.75rem 1.5rem;
    }
    .newsletter-bar .container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      flex-wrap: wrap;
    }
    .nl-left {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .nl-icon {
      font-size: 2rem;
    }
    .nl-left h4 {
      color: #fff;
      font-size: 1.1rem;
      font-weight: 700;
      margin: 0 0 .2rem;
    }
    .nl-left p {
      color: rgba(255,255,255,.85);
      font-size: .9rem;
      margin: 0;
    }
    .nl-form {
      display: flex;
      gap: 0;
      flex: 1;
      max-width: 420px;
    }
    .nl-form input {
      flex: 1;
      padding: .8rem 1.25rem;
      border: none;
      border-radius: 10px 0 0 10px;
      font-size: .95rem;
      outline: none;
    }
    .nl-form button {
      padding: .8rem 1.5rem;
      background: #1a1a2e;
      color: #fff;
      border: none;
      border-radius: 0 10px 10px 0;
      font-weight: 700;
      cursor: pointer;
      transition: background .2s;
      white-space: nowrap;
    }
    .nl-form button:hover {
      background: #0f3460;
    }

    /* ── Main footer ── */
    .footer-main {
      background: #0d0d1f;
      padding: 4rem 1.5rem 2rem;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    .grid {
      display: grid;
      grid-template-columns: 1.6fr 1fr 1fr 1.4fr;
      gap: 3rem;
    }

    /* Brand */
    .logo {
      height: 48px;
      margin-bottom: 1.25rem;
      display: block;
    }
    .brand-desc {
      color: rgba(255,255,255,.55);
      line-height: 1.75;
      font-size: .9rem;
      margin-bottom: 1.5rem;
    }

    /* Socials */
    .socials {
      display: flex;
      gap: .75rem;
      margin-bottom: 1.75rem;
    }
    .socials a {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.12);
      display: flex;
      align-items: center;
      justify-content: center;
      color: rgba(255,255,255,.6);
      transition: all .25s;
      text-decoration: none;
    }
    .socials a svg {
      width: 16px;
      height: 16px;
    }
    .socials a:hover {
      background: #f5a623;
      border-color: #f5a623;
      color: #fff;
      transform: translateY(-3px);
    }

    /* Contact list */
    .contact-list {
      display: flex;
      flex-direction: column;
      gap: .75rem;
    }
    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: .75rem;
      color: rgba(255,255,255,.55);
      font-size: .9rem;
    }
    .c-icon {
      font-size: 1rem;
      flex-shrink: 0;
      margin-top: .1rem;
    }

    /* Nav columns */
    .col-links h4,
    .col-posts h4 {
      color: #fff;
      font-size: 1rem;
      font-weight: 700;
      margin-bottom: 1.5rem;
      padding-bottom: .75rem;
      border-bottom: 2px solid #f5a623;
      display: inline-block;
    }
    .col-links ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: .65rem;
    }
    .col-links a {
      color: rgba(255,255,255,.55);
      text-decoration: none;
      font-size: .9rem;
      transition: color .2s, padding-left .2s;
      display: flex;
      align-items: center;
      gap: .4rem;
    }
    .col-links a:hover {
      color: #f5a623;
      padding-left: 4px;
    }
    .arrow {
      color: #f5a623;
      font-size: 1.1rem;
      line-height: 1;
    }

    /* Recent posts */
    .col-posts h4 {
      display: inline-block;
    }
    .post-list {
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
    }
    .post-item {
      display: flex;
      gap: .9rem;
      align-items: flex-start;
      text-decoration: none;
      transition: transform .2s;
    }
    .post-item:hover {
      transform: translateX(4px);
    }
    .post-item img {
      width: 64px;
      height: 56px;
      object-fit: cover;
      border-radius: 8px;
      flex-shrink: 0;
    }
    .post-info {
      display: flex;
      flex-direction: column;
      gap: .3rem;
    }
    .post-date {
      font-size: .78rem;
      color: #f5a623;
    }
    .post-title {
      font-size: .88rem;
      color: rgba(255,255,255,.7);
      line-height: 1.4;
      transition: color .2s;
    }
    .post-item:hover .post-title {
      color: #f5a623;
    }

    /* ── Bottom bar ── */
    .footer-bottom {
      background: #080810;
      padding: 1.25rem 1.5rem;
    }
    .bottom-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .footer-bottom p {
      color: rgba(255,255,255,.45);
      font-size: .85rem;
      margin: 0;
    }
    .footer-bottom strong {
      color: #f5a623;
    }
    .payment-icons {
      display: flex;
      gap: .5rem;
      font-size: 1.4rem;
    }
    .legal-links {
      display: flex;
      gap: 1.5rem;
    }
    .legal-links a {
      color: rgba(255,255,255,.4);
      text-decoration: none;
      font-size: .82rem;
      transition: color .2s;
    }
    .legal-links a:hover {
      color: #f5a623;
    }

    /* ── Responsive ── */
    @media (max-width: 1024px) {
      .grid {
        grid-template-columns: 1fr 1fr;
        gap: 2.5rem;
      }
      .col-brand {
        grid-column: 1 / -1;
      }
    }

    @media (max-width: 640px) {
      .grid {
        grid-template-columns: 1fr;
      }
      .nl-form { max-width: 100%; }
      .bottom-inner {
        flex-direction: column;
        text-align: center;
      }
      .legal-links { justify-content: center; }
    }

  `],
})
export class FooterComponent {
  private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;

  services = computed(() => [
    this.t()('footer.s1'),
    this.t()('footer.s2'),
    this.t()('footer.s3'),
    this.t()('footer.s4'),
    this.t()('footer.s5'),
    this.t()('footer.s6'),
  ]);

  useful = computed(() => [
    this.t()('footer.u1'),
    this.t()('footer.u2'),
    this.t()('footer.u3'),
    this.t()('footer.u4'),
    this.t()('footer.u5'),
    this.t()('footer.u6'),
  ]);

  // ✅ images en dur, textes traduits
  posts = computed(() => [
    { img: 'images/footer-post-1-1.jpg', title: this.t()('footer.p1.title'), date: this.t()('footer.p1.date') },
    { img: 'images/footer-post-1-2.jpg', title: this.t()('footer.p2.title'), date: this.t()('footer.p2.date') },
  ]);
}