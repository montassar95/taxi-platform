import { Component, computed, inject, signal } from '@angular/core';
import { NgFor, NgClass } from '@angular/common';
import { TranslationService } from '../../i18n/translation.service';

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  quote: string;
  tag: string;
  featured?: boolean;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [NgFor, NgClass],
  template: `
    <section id="testimonials" class="section">

      <div class="bg-shape shape1"></div>
      <div class="bg-shape shape2"></div>

      <div class="container">

        <!-- En-tête -->
        <div class="header">
          <div class="badge">
            <span class="badge-dot"></span>
            {{ t()('test.eyebrow') }}
          </div>
          <h2>
            {{ t()('test.title1') }}
            <span class="highlight">{{ t()('test.title2') }}</span>
          </h2>
          <p class="subtitle">{{ t()('test.subtitle') }}</p>
        </div>

        <!-- Grille de cartes -->
        <div class="cards-track">
          <div
            class="card"
            [ngClass]="{ featured: c.featured }"
            *ngFor="let c of currentPage()"
          >
            <span class="quote-icon">"</span>

            <div class="stars">
              <span class="star" *ngFor="let s of [1,2,3,4,5]">★</span>
            </div>

            <p class="quote-text">"{{ c.quote }}"</p>

            <div class="divider"></div>

            <div class="author">
              <div class="avatar-wrap">
                <img class="avatar" [src]="c.avatar" [alt]="c.name" />
                <div class="verified">✓</div>
              </div>
              <div class="author-info">
                <div class="author-name">{{ c.name }}</div>
                <div class="author-role">{{ c.role }}</div>
              </div>
              <span class="service-tag">{{ c.tag }}</span>
            </div>
          </div>
        </div>

        <!-- Navigation -->
        <div class="nav-row">
          <button class="nav-btn" (click)="prev()">&#8249;</button>
          <div class="dots">
            <button
              class="dot"
              [ngClass]="{ active: i === page() }"
              *ngFor="let p of testimonials(); let i = index"
              (click)="page.set(i)"
            ></button>
          </div>
          <button class="nav-btn" (click)="next()">&#8250;</button>
          <span class="counter">{{ page() + 1 }} / {{ testimonials().length }}</span>
        </div>

        <!-- Stats -->
        <div class="stats-row">
          <div class="stat-cell" *ngFor="let s of stats()">
            <span class="stat-num">{{ s.value }}</span>
            <div class="stat-lbl">{{ s.label }}</div>
          </div>
        </div>

      </div>
    </section>
  `,
  styles: [`

    /* ── Section ── */
    .section {
      padding: 5rem 1.5rem;
      background: linear-gradient(160deg, #0f0f1e 0%, #1a1a2e 60%, #0f3460 100%);
      position: relative;
      overflow: hidden;
    }
    .bg-shape {
      position: absolute;
      border-radius: 50%;
      background: rgba(245, 166, 35, 0.06);
      pointer-events: none;
    }
    .shape1 { width: 500px; height: 500px; top: -150px; right: -150px; }
    .shape2 { width: 300px; height: 300px; bottom: -80px; left: -80px; }

    .container {
      max-width: 1100px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }

    /* ── En-tête ── */
    .header {
      text-align: center;
      margin-bottom: 3.5rem;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: .5rem;
      background: rgba(245, 166, 35, 0.15);
      border: 1px solid rgba(245, 166, 35, 0.3);
      color: #f5a623;
      padding: .4rem 1.2rem;
      border-radius: 30px;
      font-weight: 700;
      font-size: .82rem;
      letter-spacing: .06em;
      text-transform: uppercase;
      margin-bottom: 1rem;
    }
    .badge-dot {
      width: 6px; height: 6px;
      background: #f5a623;
      border-radius: 50%;
    }
    h2 {
      font-size: clamp(1.8rem, 4vw, 2.5rem);
      font-weight: 800;
      color: #fff;
      line-height: 1.15;
    }
    .highlight { color: #f5a623; }
    .subtitle {
      color: rgba(255, 255, 255, 0.5);
      margin-top: .75rem;
      font-size: 1rem;
    }

    /* ── Cards ── */
    .cards-track {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    .card {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 2rem;
      position: relative;
      transition: transform .3s ease, background .3s, border-color .3s;
    }
    .card:hover {
      transform: translateY(-8px);
      background: rgba(255, 255, 255, 0.09);
      border-color: rgba(245, 166, 35, 0.4);
    }
    .card.featured {
      background: linear-gradient(
        135deg,
        rgba(245, 166, 35, 0.18) 0%,
        rgba(245, 166, 35, 0.06) 100%
      );
      border-color: rgba(245, 166, 35, 0.5);
    }
    .card.featured::before {
      content: 'TOP AVIS';
      position: absolute;
      top: -13px;
      left: 50%;
      transform: translateX(-50%);
      background: #f5a623;
      color: #fff;
      font-size: .72rem;
      font-weight: 800;
      letter-spacing: .08em;
      padding: .3rem 1.1rem;
      border-radius: 20px;
      white-space: nowrap;
    }

    /* ── Contenu de la carte ── */
    .quote-icon {
      font-size: 4.5rem;
      line-height: 1;
      color: #f5a623;
      opacity: .22;
      font-family: Georgia, serif;
      display: block;
      margin-bottom: .2rem;
    }
    .stars {
      display: flex;
      gap: 3px;
      margin-bottom: 1rem;
    }
    .star { color: #f5a623; font-size: 1rem; }
    .quote-text {
      color: rgba(255, 255, 255, 0.75);
      font-size: .95rem;
      line-height: 1.75;
      font-style: italic;
      margin-bottom: 1.75rem;
    }
    .divider {
      height: 1px;
      background: rgba(255, 255, 255, 0.1);
      margin-bottom: 1.25rem;
    }

    /* ── Auteur ── */
    .author {
      display: flex;
      align-items: center;
      gap: .9rem;
    }
    .avatar-wrap {
      position: relative;
      flex-shrink: 0;
    }
    .avatar {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid rgba(245, 166, 35, 0.5);
      display: block;
    }
    .verified {
      position: absolute;
      bottom: -2px; right: -2px;
      width: 18px; height: 18px;
      background: #f5a623;
      border-radius: 50%;
      border: 2px solid #1a1a2e;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 9px;
      color: #fff;
      font-weight: 800;
    }
    .author-name {
      font-weight: 700;
      color: #fff;
      font-size: .95rem;
    }
    .author-role {
      color: rgba(255, 255, 255, 0.45);
      font-size: .8rem;
      margin-top: .15rem;
    }
    .service-tag {
      margin-left: auto;
      background: rgba(245, 166, 35, 0.15);
      border: 1px solid rgba(245, 166, 35, 0.25);
      color: #f5a623;
      font-size: .72rem;
      font-weight: 700;
      padding: .25rem .7rem;
      border-radius: 20px;
      white-space: nowrap;
      flex-shrink: 0;
    }

    /* ── Navigation ── */
    .nav-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      margin-top: 2.5rem;
    }
    .nav-btn {
      width: 44px; height: 44px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #fff;
      font-size: 1.3rem;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: all .2s;
      line-height: 1;
    }
    .nav-btn:hover {
      background: #f5a623;
      border-color: #f5a623;
    }
    .dots {
      display: flex;
      gap: .5rem;
    }
    .dot {
      height: 8px;
      border-radius: 4px;
      border: none;
      cursor: pointer;
      transition: all .3s ease;
      background: rgba(255, 255, 255, 0.25);
      width: 8px;
    }
    .dot.active {
      background: #f5a623;
      width: 24px;
    }
    .counter {
      color: rgba(255, 255, 255, 0.4);
      font-size: .85rem;
      min-width: 40px;
      text-align: center;
    }

    /* ── Stats ── */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      overflow: hidden;
      margin-top: 3rem;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .stat-cell {
      background: rgba(255, 255, 255, 0.04);
      padding: 1.75rem;
      text-align: center;
    }
    .stat-num {
      font-size: 2.2rem;
      font-weight: 800;
      color: #f5a623;
      display: block;
    }
    .stat-lbl {
      color: rgba(255, 255, 255, 0.45);
      font-size: .85rem;
      margin-top: .4rem;
    }

    /* ── Responsive ── */
    @media (max-width: 900px) {
      .cards-track {
        grid-template-columns: repeat(2, 1fr);
      }
      .cards-track .card:last-child {
        display: none;
      }
    }
    @media (max-width: 580px) {
      .cards-track {
        grid-template-columns: 1fr;
      }
      .cards-track .card:last-child {
        display: block;
      }
      .stats-row {
        grid-template-columns: 1fr;
      }
    }

  `],
})
export class TestimonialsComponent {
  private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;

  page = signal(0);

  // ✅ computed : quotes + roles + tags se mettent à jour au changement de langue
  testimonials = computed(() => [
    // ── Page 1 ──
    [
      {
        name: 'Amira B.',    avatar: 'images/author-1-1.png',
        featured: false,
        quote: this.t()('test.p1.t1.quote'),
        role:  this.t()('test.p1.t1.role'),
        tag:   this.t()('test.tag.standard'),
      },
      {
        name: 'Mohamed K.', avatar: 'images/author-1-2.png',
        featured: true,
        quote: this.t()('test.p1.t2.quote'),
        role:  this.t()('test.p1.t2.role'),
        tag:   this.t()('test.tag.premium'),
      },
      {
        name: 'Sana L.',    avatar: 'images/author-1-3.png',
        featured: false,
        quote: this.t()('test.p1.t3.quote'),
        role:  this.t()('test.p1.t3.role'),
        tag:   this.t()('test.tag.airport'),
      },
    ],
    // ── Page 2 ──
    [
      {
        name: 'Karim T.',   avatar: 'images/author-1-4.png',
        featured: false,
        quote: this.t()('test.p2.t1.quote'),
        role:  this.t()('test.p2.t1.role'),
        tag:   this.t()('test.tag.standard'),
      },
      {
        name: 'Leila M.',   avatar: 'images/author-1-1.png',
        featured: true,
        quote: this.t()('test.p2.t2.quote'),
        role:  this.t()('test.p2.t2.role'),
        tag:   this.t()('test.tag.night'),
      },
      {
        name: 'Yassine R.', avatar: 'images/author-1-2.png',
        featured: false,
        quote: this.t()('test.p2.t3.quote'),
        role:  this.t()('test.p2.t3.role'),
        tag:   this.t()('test.tag.vip'),
      },
    ],
  ]);

  stats = computed(() => [
    { value: '50K+', label: this.t()('test.stat1') },
    { value: '4.9 ★', label: this.t()('test.stat2') },
    { value: '99%',  label: this.t()('test.stat3') },
  ]);

  currentPage = computed(() => this.testimonials()[this.page()]);

  next() {
    this.page.update(p => (p + 1) % this.testimonials().length);
  }
  prev() {
    this.page.update(p => (p - 1 + this.testimonials().length) % this.testimonials().length);
  }
}