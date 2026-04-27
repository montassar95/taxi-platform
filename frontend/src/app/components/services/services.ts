import { Component, computed, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { TranslationService } from '../../i18n/translation.service';

interface ServiceCard {
  num: string;
  icon: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  price: string;
  unit: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [NgFor,NgIf],
  template: `
    <section id="services" class="section">
      <div class="bg-line"></div>
      <div class="container">

        <!-- En-tête split -->
        <div class="header">
          <div class="header-left">
            <div class="eyebrow">
              <div class="eyebrow-line"></div>
              <span class="eyebrow-text">{{ t()('services.eyebrow') }}</span>
            </div>
            <h2>
              {{ t()('services.title1') }}<br>
              <em>{{ t()('services.title2') }}</em>
              {{ t()('services.title3') }}
            </h2>
          </div>
          <div class="header-right">
            <p>{{ t()('services.subtitle') }}</p>
            <a href="#" class="all-btn">
              {{ t()('services.allBtn') }}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Grille de cartes -->
        <div class="grid">
          <div class="card" *ngFor="let s of services()">

            <div class="card-img">
              <img [src]="s.image" [alt]="s.title" />
              <div class="img-overlay"></div>
              <div class="card-num">{{ s.num }}</div>
              <div class="card-tag">{{ s.tag }}</div>
            </div>

            <div class="card-body">
              <div class="service-icon">{{ s.icon }}</div>
              <h3>{{ s.title }}</h3>
              <p class="desc">{{ s.description }}</p>

              <div class="features">
                <div class="feat" *ngFor="let f of s.features">
                  <div class="feat-dot"></div>
                  {{ f }}
                </div>
              </div>

              <div class="card-footer">
                <div class="price">
                  <span class="price-from">{{ t()('services.priceFrom') }}</span>
                  <span class="price-val">{{ s.price }}</span>
                  <span class="price-unit">{{ s.unit }}</span>
                </div>
                <a href="#" class="cta-btn">
                  {{ t()('services.book') }}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              </div>
            </div>

          </div>
        </div>

        <!-- Bande de stats -->
        <div class="bottom-strip">
          <div class="strip-stats">
            <div class="strip-stat" *ngFor="let s of stats(); let last = last">
              <div class="strip-num">{{ s.value }}</div>
              <div class="strip-lbl">{{ s.label }}</div>
              <div class="strip-divider" *ngIf="!last"></div>
            </div>
          </div>
          <a href="#" class="strip-cta">
            {{ t()('services.stripCta') }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

      </div>
    </section>
  `,
  styles: [`

    /* ── Section ── */
    .section {
      padding: 5rem 1.5rem;
      background: #f4f6f9;
      position: relative;
      overflow: hidden;
    }
    .bg-line {
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 4px;
      background: linear-gradient(90deg, #f5a623, #e8863a, #1a1a2e);
    }
    .container { max-width: 1200px; margin: 0 auto; }

    /* ── En-tête ── */
    .header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 2rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }
    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: .5rem;
      margin-bottom: .85rem;
    }
    .eyebrow-line {
      width: 32px; height: 2px;
      background: #f5a623; border-radius: 2px;
    }
    .eyebrow-text {
      font-size: .78rem; font-weight: 800;
      letter-spacing: .12em; text-transform: uppercase;
      color: #f5a623;
    }
    h2 {
      font-size: clamp(2rem, 4vw, 2.6rem);
      font-weight: 900; color: #0f1523; line-height: 1.1;
    }
    h2 em { font-style: normal; color: #f5a623; }
    .header-right { max-width: 360px; }
    .header-right p {
      color: #5a6476; line-height: 1.7;
      font-size: .95rem; margin-bottom: 1.25rem;
    }
    .all-btn {
      display: inline-flex; align-items: center; gap: .6rem;
      color: #0f1523; font-weight: 700; font-size: .88rem;
      text-decoration: none;
      border-bottom: 2px solid #f5a623; padding-bottom: 2px;
      transition: color .2s;
    }
    .all-btn:hover { color: #f5a623; }
    .all-btn svg {
      width: 16px; height: 16px;
      transition: transform .2s;
    }
    .all-btn:hover svg { transform: translateX(4px); }

    /* ── Grille ── */
    .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }

    /* ── Carte ── */
    .card {
      background: #fff;
      border-radius: 20px;
      overflow: hidden;
      position: relative;
      border: 1px solid rgba(0,0,0,.06);
      transition: transform .3s ease, box-shadow .3s ease;
    }
    .card:hover {
      transform: translateY(-10px);
      box-shadow: 0 24px 60px rgba(15,21,35,.14);
    }

    /* Image */
    .card-img {
      height: 230px;
      overflow: hidden;
      position: relative;
    }
    .card-img img {
      width: 100%; height: 100%;
      object-fit: cover;
      transition: transform .5s ease;
    }
    .card:hover .card-img img { transform: scale(1.07); }
    .img-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(15,21,35,.7) 0%, transparent 55%);
    }
    .card-num {
      position: absolute; top: 16px; right: 16px;
      width: 36px; height: 36px;
      background: rgba(255,255,255,.15);
      border: 1px solid rgba(255,255,255,.25);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: .72rem; font-weight: 800; color: #fff;
      letter-spacing: .04em;
    }
    .card-tag {
      position: absolute; bottom: 16px; left: 16px;
      background: #f5a623; color: #fff;
      font-size: .7rem; font-weight: 800;
      letter-spacing: .06em; text-transform: uppercase;
      padding: .3rem .85rem; border-radius: 20px;
    }

    /* Corps */
    .card-body { padding: 1.6rem; }
    .service-icon {
      width: 44px; height: 44px;
      border-radius: 12px;
      background: #fff8ec;
      border: 1px solid #fde8b8;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.3rem;
      margin-bottom: 1rem;
    }
    h3 {
      font-size: 1.15rem; font-weight: 800;
      color: #0f1523; margin-bottom: .55rem;
    }
    .desc {
      color: #6b7585; font-size: .9rem;
      line-height: 1.65; margin-bottom: 1.25rem;
    }
    .features {
      display: flex; flex-direction: column;
      gap: .45rem; margin-bottom: 1.5rem;
    }
    .feat {
      display: flex; align-items: center; gap: .55rem;
      font-size: .82rem; color: #5a6476;
    }
    .feat-dot {
      width: 6px; height: 6px;
      border-radius: 50%; background: #f5a623; flex-shrink: 0;
    }

    /* Footer de carte */
    .card-footer {
      display: flex; align-items: center;
      justify-content: space-between;
      padding-top: 1.1rem;
      border-top: 1px solid #f0f2f5;
    }
    .price { display: flex; align-items: baseline; gap: .25rem; flex-wrap: wrap; }
    .price-from { font-size: .75rem; color: #9ba4b0; }
    .price-val { font-size: 1.15rem; font-weight: 800; color: #0f1523; }
    .price-unit { font-size: .78rem; color: #9ba4b0; }
    .cta-btn {
      display: inline-flex; align-items: center; gap: .4rem;
      padding: .55rem 1.1rem;
      background: #0f1523; color: #fff;
      border-radius: 30px;
      font-size: .82rem; font-weight: 700;
      text-decoration: none;
      transition: background .2s;
      white-space: nowrap;
    }
    .cta-btn:hover { background: #f5a623; }
    .cta-btn svg { width: 14px; height: 14px; }

    /* ── Bande stats ── */
    .bottom-strip {
      margin-top: 3rem;
      background: #0f1523;
      border-radius: 20px;
      padding: 1.75rem 2.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;
      flex-wrap: wrap;
    }
    .strip-stats {
      display: flex;
      align-items: center;
      gap: 2.5rem;
      flex-wrap: wrap;
    }
    .strip-stat { position: relative; }
    .strip-num {
      font-size: 1.8rem; font-weight: 900;
      color: #f5a623; line-height: 1;
    }
    .strip-lbl {
      font-size: .78rem;
      color: rgba(255,255,255,.45);
      margin-top: .25rem; letter-spacing: .04em;
    }
    .strip-divider {
      width: 1px; height: 40px;
      background: rgba(255,255,255,.12);
    }
    .strip-cta {
      display: inline-flex; align-items: center; gap: .6rem;
      background: #f5a623; color: #fff;
      padding: .85rem 1.75rem;
      border-radius: 30px;
      font-weight: 800; font-size: .9rem;
      text-decoration: none;
      transition: opacity .2s; white-space: nowrap;
    }
    .strip-cta:hover { opacity: .88; }

    /* ── Responsive ── */
    @media (max-width: 960px) {
      .grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 600px) {
      .grid { grid-template-columns: 1fr; }
      .header { flex-direction: column; align-items: flex-start; }
      .header-right { max-width: 100%; }
      .bottom-strip { padding: 1.5rem; }
      .strip-stats { gap: 1.5rem; }
    }

  `],
})
export class ServicesComponent {
private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;

  // ✅ computed : tout se recalcule au changement de langue
  services = computed(() => [
    {
      num: '01', icon: '🚗',
      image: 'images/taxiStandar.png',
      price: '0.8 DT',
      tag:         this.t()('services.s1.tag'),
      title:       this.t()('services.s1.title'),
      description: this.t()('services.s1.desc'),
      unit:        this.t()('services.s1.unit'),
      features: [
        this.t()('services.s1.f1'),
        this.t()('services.s1.f2'),
        this.t()('services.s1.f3'),
      ],
    },
    {
      num: '02', icon: '⭐',
      image: 'images/taxiPro.png',
      price: '1.5 DT',
      tag:         this.t()('services.s2.tag'),
      title:       this.t()('services.s2.title'),
      description: this.t()('services.s2.desc'),
      unit:        this.t()('services.s2.unit'),
      features: [
        this.t()('services.s2.f1'),
        this.t()('services.s2.f2'),
        this.t()('services.s2.f3'),
      ],
    },
    {
      num: '03', icon: '✈️',
      image: 'images/carthage.jpg',
      price: '35 DT',
      tag:         this.t()('services.s3.tag'),
      title:       this.t()('services.s3.title'),
      description: this.t()('services.s3.desc'),
      unit:        this.t()('services.s3.unit'),
      features: [
        this.t()('services.s3.f1'),
        this.t()('services.s3.f2'),
        this.t()('services.s3.f3'),
      ],
    },
  ]);

  stats = computed(() => [
    { value: '50K+',  label: this.t()('services.stat1') },
    { value: '1200+', label: this.t()('services.stat2') },
    { value: '24/7',  label: this.t()('services.stat3') },
    { value: '4.9★',  label: this.t()('services.stat4') },
  ]);
}