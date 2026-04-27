import { Component, computed, inject } from '@angular/core';
import { NgFor, NgClass, NgIf } from '@angular/common';
import { TranslationService } from '../../i18n/translation.service';

interface Step {
  num: string;
  label: string;
  badge: { icon: string; text: string };
  title: string;
  description: string;
  image: string;
  features: { icon: string; text: string }[];
  pills: { text: string; accent: boolean }[];
}

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [NgFor, NgClass, NgIf],
  template: `
    <section id="how-it-works" class="section">

      <div class="bg-decor"></div>
      <div class="bg-decor2"></div>

      <div class="container">

        <!-- En-tête -->
        <div class="header">
          <div class="header-left">
            <div class="eyebrow">
              <div class="eyebrow-line"></div>
              <span class="eyebrow-text">{{ t()('hiw.eyebrow') }}</span>
            </div>
            <h2>
              {{ t()('hiw.title1') }}<br>
              <em>{{ t()('hiw.title2') }}</em>
            </h2>
          </div>
          <div class="header-right">
            <p>{{ t()('hiw.subtitle') }}</p>
          </div>
        </div>

        <!-- Étapes -->
        <div class="steps">
          <div
            class="step"
            [ngClass]="{ 'step-reverse': i % 2 !== 0, 'step-last': i === steps().length - 1 }"
            *ngFor="let s of steps(); let i = index"
          >
            <!-- Image -->
            <div class="step-img">
              <img [src]="s.image" [alt]="s.title" />
              <div class="img-overlay"></div>
              <div class="img-badge">
                <span class="badge-icon">{{ s.badge.icon }}</span>
                <span class="badge-text">{{ s.badge.text }}</span>
              </div>
            </div>

            <!-- Numéro central -->
            <div class="step-center">
              <div class="step-num">{{ s.num }}</div>
              <div class="step-line" *ngIf="i < steps().length - 1"></div>
            </div>

            <!-- Contenu -->
            <div class="step-content">
              <div class="step-label">{{ s.label }}</div>
              <h3>{{ s.title }}</h3>
              <p class="desc">{{ s.description }}</p>

              <div class="feat-row" *ngFor="let f of s.features">
                <div class="feat-icon">{{ f.icon }}</div>
                <span class="feat-text">{{ f.text }}</span>
              </div>

              <div class="pill-row">
                <div
                  class="pill"
                  [ngClass]="{ accent: p.accent }"
                  *ngFor="let p of s.pills"
                >{{ p.text }}</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  `,
  styles: [`

    /* ── Section ── */
    .section {
      padding: 5rem 1.5rem;
      background: #fff;
      position: relative;
      overflow: hidden;
    }
    .bg-decor {
      position: absolute; right: -120px; top: 50%;
      transform: translateY(-50%);
      width: 480px; height: 480px;
      border-radius: 50%;
      border: 60px solid #f4f6f9;
      pointer-events: none;
    }
    .bg-decor2 {
      position: absolute; left: -80px; bottom: -80px;
      width: 280px; height: 280px;
      border-radius: 50%;
      border: 40px solid #fff8ec;
      pointer-events: none;
    }
    .container {
      max-width: 1100px; margin: 0 auto;
      position: relative; z-index: 1;
    }

    /* ── En-tête ── */
    .header {
      display: flex; align-items: flex-end;
      justify-content: space-between;
      margin-bottom: 4rem; gap: 2rem; flex-wrap: wrap;
    }
    .eyebrow {
      display: inline-flex; align-items: center;
      gap: .5rem; margin-bottom: .85rem;
    }
    .eyebrow-line {
      width: 32px; height: 2px;
      background: #f5a623; border-radius: 2px;
    }
    .eyebrow-text {
      font-size: .78rem; font-weight: 800;
      letter-spacing: .12em; text-transform: uppercase; color: #f5a623;
    }
    h2 {
      font-size: clamp(2rem, 4vw, 2.6rem);
      font-weight: 900; color: #0f1523; line-height: 1.1;
    }
    h2 em { font-style: normal; color: #f5a623; }
    .header-right p {
      color: #5a6476; line-height: 1.7;
      font-size: .95rem; max-width: 340px;
    }

    /* ── Étapes ── */
    .steps {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    .step {
      display: grid;
      grid-template-columns: 1fr 80px 1fr;
      align-items: center;
    }
    /* Étape paire : image gauche, contenu droite */
    .step .step-img   { order: 1; }
    .step .step-center{ order: 2; }
    .step .step-content{ order: 3; }

    /* Étape impaire : contenu gauche, image droite */
    .step-reverse .step-content { order: 1; text-align: right; }
    .step-reverse .step-center  { order: 2; }
    .step-reverse .step-img     { order: 3; }
    .step-reverse .feat-row     { justify-content: flex-end; }
    .step-reverse .pill-row     { justify-content: flex-end; }

    /* ── Image ── */
    .step-img {
      border-radius: 20px; overflow: hidden;
      height: 280px; position: relative;
    }
    .step-img img {
      width: 100%; height: 100%;
      object-fit: cover;
      transition: transform .5s ease;
    }
    .step:hover .step-img img { transform: scale(1.05); }
    .img-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(15,21,35,.38) 0%, transparent 60%);
    }
    .img-badge {
      position: absolute; top: 20px; left: 20px;
      background: rgba(255,255,255,.15);
      border: 1px solid rgba(255,255,255,.3);
      border-radius: 12px; padding: .5rem .85rem;
      display: flex; align-items: center; gap: .5rem;
    }
    .badge-icon { font-size: 1rem; }
    .badge-text {
      font-size: .72rem; font-weight: 700;
      color: #fff; letter-spacing: .04em;
    }

    /* ── Centre numéroté ── */
    .step-center {
      display: flex; flex-direction: column;
      align-items: center; gap: 0;
      position: relative; z-index: 2;
    }
    .step-num {
      width: 56px; height: 56px;
      border-radius: 50%;
      background: #0f1523;
      color: #f5a623;
      font-size: 1.05rem; font-weight: 900;
      display: flex; align-items: center; justify-content: center;
      border: 3px solid #f5a623;
      flex-shrink: 0; z-index: 2;
    }
    .step-line {
      width: 2px; min-height: 80px; flex: 1;
      background: linear-gradient(to bottom, #f5a623, rgba(245,166,35,.08));
      margin: 4px 0;
    }

    /* ── Contenu ── */
    .step-content { padding: 0 2rem; }
    .step-reverse .step-content { padding: 0 2rem 0 0; }

    .step-label {
      font-size: .72rem; font-weight: 800;
      letter-spacing: .1em; text-transform: uppercase;
      color: #f5a623; margin-bottom: .6rem;
    }
    h3 {
      font-size: 1.4rem; font-weight: 900;
      color: #0f1523; margin-bottom: .75rem; line-height: 1.2;
    }
    .desc {
      color: #6b7585; font-size: .92rem;
      line-height: 1.7; margin-bottom: 1.25rem;
    }
    .feat-row {
      display: flex; align-items: center;
      gap: .6rem; margin-bottom: .5rem;
    }
    .feat-icon {
      width: 28px; height: 28px;
      border-radius: 8px;
      background: #fff8ec;
      border: 1px solid #fde8b8;
      display: flex; align-items: center; justify-content: center;
      font-size: .85rem; flex-shrink: 0;
    }
    .feat-text {
      font-size: .82rem; color: #5a6476; font-weight: 500;
    }
    .pill-row {
      display: flex; gap: .5rem;
      margin-top: 1.1rem; flex-wrap: wrap;
    }
    .pill {
      padding: .3rem .85rem; border-radius: 20px;
      font-size: .72rem; font-weight: 700;
      background: #f4f6f9; color: #5a6476;
    }
    .pill.accent {
      background: #fff8ec; color: #c47d10;
      border: 1px solid #fde8b8;
    }

    /* ── Responsive ── */
    @media (max-width: 768px) {
      .step,
      .step-reverse {
        grid-template-columns: 1fr !important;
      }
      .step .step-img,
      .step .step-center,
      .step .step-content,
      .step-reverse .step-img,
      .step-reverse .step-center,
      .step-reverse .step-content {
        order: unset !important;
        text-align: left !important;
      }
      .step-reverse .feat-row,
      .step-reverse .pill-row { justify-content: flex-start; }
      .step-content, .step-reverse .step-content { padding: 0; }
      .step-center { flex-direction: row; }
      .step-line { width: 80px; height: 2px; min-height: unset; }
      .header { flex-direction: column; align-items: flex-start; }
    }

  `],
})
export class HowItWorksComponent {
  private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;

  steps = computed(() => [
    {
      num: '01',
      image: 'images/reservation.png',
      badge:       { icon: '📍', text: this.t()('hiw.s1.badge') },
      label:       this.t()('hiw.s1.label'),
      title:       this.t()('hiw.s1.title'),
      description: this.t()('hiw.s1.desc'),
      features: [
        { icon: '⚡',  text: this.t()('hiw.s1.f1') },
        { icon: '🗺️', text: this.t()('hiw.s1.f2') },
        { icon: '🔁',  text: this.t()('hiw.s1.f3') },
      ],
      pills: [
        { text: this.t()('hiw.s1.p1'), accent: true  },
        { text: this.t()('hiw.s1.p2'), accent: false },
        { text: this.t()('hiw.s1.p3'), accent: false },
      ],
    },
    {
      num: '02',
      image: 'images/reservation222.png',
      badge:       { icon: '⭐', text: this.t()('hiw.s2.badge') },
      label:       this.t()('hiw.s2.label'),
      title:       this.t()('hiw.s2.title'),
      description: this.t()('hiw.s2.desc'),
      features: [
        { icon: '🚗', text: this.t()('hiw.s2.f1') },
        { icon: '💳', text: this.t()('hiw.s2.f2') },
        { icon: '🕐', text: this.t()('hiw.s2.f3') },
      ],
      pills: [
        { text: this.t()('hiw.s2.p1'), accent: true },
        { text: this.t()('hiw.s2.p2'), accent: true },
        { text: this.t()('hiw.s2.p3'), accent: true },
      ],
    },
    {
      num: '03',
      image: 'images/reservation333.png',
      badge:       { icon: '✅', text: this.t()('hiw.s3.badge') },
      label:       this.t()('hiw.s3.label'),
      title:       this.t()('hiw.s3.title'),
      description: this.t()('hiw.s3.desc'),
      features: [
        { icon: '📡', text: this.t()('hiw.s3.f1') },
        { icon: '🛡️', text: this.t()('hiw.s3.f2') },
        { icon: '⭐', text: this.t()('hiw.s3.f3') },
      ],
      pills: [
        { text: this.t()('hiw.s3.p1'), accent: true  },
        { text: this.t()('hiw.s3.p2'), accent: false },
      ],
    },
  ]);
}