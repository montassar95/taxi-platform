// partners.component.ts
import { Component, computed, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { TranslationService } from '../i18n/translation.service';

interface Partner {
  name: string;
  sector: string;
  logoPath: string;
}

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [NgFor],
  template: `
    <section class="section">
      <div class="glow-orb"></div>

      <div class="container">
        <div class="header">
          <div class="eyebrow">
            <div class="eyebrow-line"></div>
            <span>{{ t()('partners.eyebrow') }}</span>
            <div class="eyebrow-line"></div>
          </div>
          <h2>
            {{ t()('partners.title1') }}<br>
            <em>{{ t()('partners.title2') }}</em>
          </h2>
          <!-- ✅ innerHTML pour le <strong> dans la phrase -->
          <p class="subtitle" [innerHTML]="t()('partners.subtitle')"></p>
        </div>

        <!-- Stats rapides -->
        <div class="quick-stats">
          <div class="qs" *ngFor="let q of quickStats()">
            <span class="qs-val">{{ q.value }}</span>
            <span class="qs-lbl">{{ q.label }}</span>
          </div>
        </div>
      </div>

      <!-- Marquee row 1 (gauche → droite) -->
      <div class="marquee-wrap">
        <div class="marquee track-left">
          <div class="logo-card" *ngFor="let p of partners()">
            <div class="logo-inner">
              <div class="logo-icon">
                <img [src]="p.logoPath" [alt]="p.name" loading="lazy" />
              </div>
              <div class="logo-info">
                <span class="logo-name">{{ p.name }}</span>
                <span class="logo-sector">{{ p.sector }}</span>
              </div>
            </div>
          </div>
          <!-- Duplication pour infini -->
          <div class="logo-card" *ngFor="let p of partners()">
            <div class="logo-inner">
              <div class="logo-icon">
                <img [src]="p.logoPath" [alt]="p.name" loading="lazy" />
              </div>
              <div class="logo-info">
                <span class="logo-name">{{ p.name }}</span>
                <span class="logo-sector">{{ p.sector }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Marquee row 2 (droite → gauche) -->
      <div class="marquee-wrap">
        <div class="marquee track-right">
          <div class="logo-card alt" *ngFor="let p of partners()">
            <div class="logo-inner">
              <div class="logo-icon">
                <img [src]="p.logoPath" [alt]="p.name" loading="lazy" />
              </div>
              <div class="logo-info">
                <span class="logo-name">{{ p.name }}</span>
                <span class="logo-sector">{{ p.sector }}</span>
              </div>
            </div>
          </div>
          <div class="logo-card alt" *ngFor="let p of partners()">
            <div class="logo-inner">
              <div class="logo-icon">
                <img [src]="p.logoPath" [alt]="p.name" loading="lazy" />
              </div>
              <div class="logo-info">
                <span class="logo-name">{{ p.name }}</span>
                <span class="logo-sector">{{ p.sector }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA bas -->
      <div class="container">
        <div class="bottom-cta">
          <div class="avatars">
            <div class="av" *ngFor="let a of avatarColors" [style.background]="a"></div>
          </div>
          <p [innerHTML]="t()('partners.cta.text')"></p>
          <a href="#contact" class="btn-cta">
            {{ t()('partners.cta.btn') }}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .section {
      padding: 5rem 0 6rem;
      background: radial-gradient(circle at 20% 30%, #0a0c1a, #03050f);
      overflow: hidden;
      position: relative;
    }

    /* Boule de lumière animée */
    .glow-orb {
      position: absolute;
      top: 20%;
      left: 50%;
      width: 800px;
      height: 800px;
      transform: translate(-50%, -50%);
      background: radial-gradient(circle, rgba(245,166,35,0.2) 0%, rgba(245,166,35,0) 70%);
      filter: blur(60px);
      pointer-events: none;
      animation: floatGlow 10s infinite alternate;
    }
    @keyframes floatGlow {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 0.4; }
      100% { transform: translate(-50%, -50%) scale(1.3); opacity: 0.8; }
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      position: relative;
      z-index: 2;
    }

    /* Header */
    .header { text-align: center; margin-bottom: 3rem; }
    .eyebrow {
      display: inline-flex; align-items: center; gap: 1rem;
      font-size: 0.8rem; font-weight: 700; letter-spacing: 0.2em;
      text-transform: uppercase; color: #f5a623; margin-bottom: 1.2rem;
      background: rgba(245,166,35,0.08);
      padding: 0.4rem 1.2rem;
      border-radius: 40px;
      backdrop-filter: blur(4px);
    }
    .eyebrow-line {
      width: 32px; height: 2px;
      background: linear-gradient(90deg, #f5a623, #f5a623);
      border-radius: 2px;
    }
    h2 {
      font-size: clamp(2rem, 4vw, 3.2rem);
      font-weight: 800; color: #fff; line-height: 1.2;
      margin-bottom: 1rem;
      letter-spacing: -0.02em;
    }
    h2 em { 
      font-style: normal; 
      background: linear-gradient(135deg, #f5a623, #ffcd7e);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .subtitle {
      color: rgba(255,255,255,0.55); font-size: 1rem; line-height: 1.6;
      max-width: 600px;
      margin: 0 auto;
    }
    .subtitle strong { color: #f5a623; font-weight: 600; }

    /* Quick stats glassmorph */
    .quick-stats {
      display: flex; justify-content: center; gap: 0;
      background: rgba(15, 20, 35, 0.6);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 32px;
      overflow: hidden;
      max-width: 560px;
      margin: 0 auto 3rem;
      box-shadow: 0 8px 20px rgba(0,0,0,0.3);
    }
    .qs {
      flex: 1; padding: 1.2rem 1rem; text-align: center;
      border-right: 1px solid rgba(255,255,255,0.06);
      transition: all 0.2s;
    }
    .qs:last-child { border-right: none; }
    .qs:hover { background: rgba(245,166,35,0.08); transform: translateY(-2px); }
    .qs-val {
      display: block; font-size: 2rem; font-weight: 800;
      background: linear-gradient(135deg, #f5a623, #ffcf7a);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      line-height: 1.1;
    }
    .qs-lbl {
      display: block; font-size: 0.75rem; font-weight: 500;
      color: rgba(255,255,255,0.5);
      margin-top: 0.3rem; letter-spacing: 0.05em;
    }

    /* Marquee */
    .marquee-wrap {
      width: 100%;
      overflow: hidden;
      margin-bottom: 2rem;
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
      mask-image: linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%);
    }
    .marquee {
      display: flex;
      gap: 2rem;
      width: max-content;
    }
    .track-left  { animation: scroll-left  40s linear infinite; }
    .track-right { animation: scroll-right 36s linear infinite; }
    .marquee:hover { animation-play-state: paused; }

    @keyframes scroll-left {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    @keyframes scroll-right {
      from { transform: translateX(-50%); }
      to   { transform: translateX(0); }
    }

    /* Logo Cards - Design moderne et spacieux */
    .logo-card {
      flex-shrink: 0;
      background: rgba(12, 16, 28, 0.65);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 32px;
      padding: 1.2rem 2rem;
      transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
      cursor: default;
      box-shadow: 0 8px 20px rgba(0,0,0,0.3);
    }
    .logo-card:hover {
      background: rgba(245,166,35,0.15);
      border-color: rgba(245,166,35,0.5);
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 20px 30px -12px rgba(0,0,0,0.5);
    }
    .logo-card.alt {
      background: rgba(8, 11, 22, 0.7);
      border-color: rgba(255,255,255,0.07);
    }
    .logo-inner {
      display: flex; align-items: center; gap: 1.2rem;
    }
    .logo-icon {
      width: 70px;    /* Très grand logo */
      height: 70px;
      border-radius: 20px;
      background: rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
      overflow: hidden;
      transition: transform 0.2s;
    }
    .logo-card:hover .logo-icon {
      transform: scale(1.05);
    }
    .logo-icon img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      padding: 8px;
    }
    .logo-name {
      display: block; font-size: 1.1rem; font-weight: 700;
      color: #fff; white-space: nowrap;
      letter-spacing: -0.2px;
      text-shadow: 0 1px 2px rgba(0,0,0,0.2);
    }
    .logo-sector {
      display: block; font-size: 0.8rem; font-weight: 500;
      color: #f5a623; white-space: nowrap;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-top: 0.2rem;
    }

    /* Bottom CTA */
    .bottom-cta {
      display: flex; align-items: center; justify-content: center;
      gap: 2rem; margin-top: 4rem; flex-wrap: wrap;
      background: rgba(255,255,255,0.03);
      backdrop-filter: blur(8px);
      padding: 1.2rem 2rem;
      border-radius: 60px;
      border: 1px solid rgba(255,255,255,0.08);
    }
    .avatars { display: flex; }
    .av {
      width: 42px; height: 42px; border-radius: 50%;
      border: 2px solid #0a0c1a;
      margin-left: -12px;
      transition: transform 0.2s, margin 0.2s;
    }
    .av:first-child { margin-left: 0; }
    .avatars:hover .av {
      transform: translateY(-3px);
      margin-right: 2px;
    }
    .bottom-cta p {
      color: rgba(255,255,255,0.7); font-size: 1rem;
      font-weight: 500;
    }
    .bottom-cta strong { color: #f5a623; font-weight: 700; }
    .btn-cta {
      display: inline-flex; align-items: center; gap: 0.7rem;
      padding: 0.9rem 2rem;
      background: linear-gradient(135deg, rgba(245,166,35,0.15), rgba(245,166,35,0.05));
      border: 1px solid rgba(245,166,35,0.5);
      color: #f5a623; border-radius: 40px;
      font-weight: 700; font-size: 1rem;
      text-decoration: none; transition: all 0.25s;
      backdrop-filter: blur(5px);
    }
    .btn-cta:hover {
      background: #f5a623; color: #0a0c1a;
      box-shadow: 0 10px 28px rgba(245,166,35,0.4);
      border-color: #f5a623;
      transform: translateY(-2px);
    }
    .btn-cta svg { width: 18px; height: 18px; stroke-width: 2.2; }

    /* Responsive */
    @media (max-width: 768px) {
      .logo-card { padding: 0.8rem 1.2rem; }
      .logo-icon { width: 50px; height: 50px; }
      .logo-name { font-size: 0.9rem; }
      .logo-sector { font-size: 0.7rem; }
      .bottom-cta { flex-direction: column; border-radius: 32px; text-align: center; }
      .qs-val { font-size: 1.5rem; }
    }
  `],
})
export class PartnersComponent {
  private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;

  avatarColors = ['#f5a623', '#e8863a', '#1d9e75', '#378add', '#d4537e'];

  quickStats = computed(() => [
    { value: '300+',  label: this.t()('partners.qs1') },
    { value: '15+',   label: this.t()('partners.qs2') },
    { value: '5 ans', label: this.t()('partners.qs3') },
  ]);

  // ✅ Noms propres en dur, secteurs traduits
  partners = computed(() => [
    { name: 'Tunisie Telecom', logoPath: 'images/tunisie-telecom.png',       sector: this.t()('partners.sec.telecom') },
    { name: 'Ooredoo Tunisie', logoPath: 'images/Ooredoo-Tunisia-Logo.png',  sector: this.t()('partners.sec.telecom') },
    { name: 'STEG',            logoPath: 'images/steg.png',                  sector: this.t()('partners.sec.energy')  },
    { name: 'Banque Zitouna',  logoPath: 'images/banque-zitouna.png',        sector: this.t()('partners.sec.finance') },
    { name: 'Attijari Bank',   logoPath: 'images/attijari-bank.png',         sector: this.t()('partners.sec.bank')    },
    { name: 'Poulina Group',   logoPath: 'images/poulina-group.png',         sector: this.t()('partners.sec.food')    },
  ]);
}