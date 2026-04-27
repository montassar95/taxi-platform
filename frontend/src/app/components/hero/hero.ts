import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgClass } from '@angular/common';
import { BookingService } from '../../services/booking';
import { TranslationService } from '../../i18n/translation.service';

type TripType    = 'aller' | 'retour' | 'entreprise';
type VehicleType = 'standard' | 'premium' | 'aeroport';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [FormsModule, NgFor, NgClass],
  template: `
    <section class="hero">

      <!-- ── Slides background ── -->
      <div class="slides">
        <div class="slide"
             *ngFor="let img of slides; let i = index"
             [ngClass]="{ active: i === activeSlide() }"
             [style.backgroundImage]="'url(' + img + ')'">
        </div>
      </div>
      <div class="hero-overlay"></div>
      <div class="bg-grid"></div>
      <div class="bg-glow"></div>
      <div class="bg-glow2"></div>

      <div class="container">

        <!-- ── TOP BAR ── -->
        <div class="top-bar">
          <div class="rank-badge">
            <span class="rank-dot"></span>
            {{ t()('hero.badge.rank') }}
          </div>
          <div class="divider-v"></div>
          <div class="live-pill">
            <span class="live-dot"></span>
            {{ availableTaxis }} {{ t()('hero.badge.live') }}
          </div>
        </div>

        <!-- ── ZONE HAUTE ── -->
        <div class="top-zone">

          <div class="hero-text">
            <div class="pretitle">{{ t()('hero.pretitle') }}</div>
            <h1>
              {{ t()('hero.title1') }}<br>
              <em class="gold">{{ t()('hero.title2') }}</em><br>
              <span class="thin">{{ t()('hero.title3') }}</span>
            </h1>
            <p class="tagline">{{ t()('hero.tagline') }}</p>

            <div class="cta-row">
              <button class="btn-primary" (click)="scrollToForm()">
                {{ t()('hero.cta.book') }}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
              <a href="https://wa.me/21600000000" target="_blank" class="btn-whatsapp">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.098.543 4.072 1.497 5.788L0 24l6.395-1.679A11.938 11.938 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.782 9.782 0 01-5.029-1.39l-.361-.214-3.737.98.998-3.648-.235-.374A9.786 9.786 0 012.182 12C2.182 6.589 6.589 2.182 12 2.182S21.818 6.589 21.818 12 17.411 21.818 12 21.818z"/>
                </svg>
                {{ t()('hero.cta.whatsapp') }}
              </a>
              <a href="#enterprise" class="btn-ghost">
                {{ t()('hero.cta.enterprise') }}
              </a>
            </div>

            <div class="nav-links">
              <a href="#services"    class="nav-link">{{ t()('hero.nav.services')   }}</a>
              <span class="nav-sep">·</span>
              <a href="#enterprise"  class="nav-link">{{ t()('hero.nav.enterprise') }}</a>
              <span class="nav-sep">·</span>
              <a href="#pricing"     class="nav-link">{{ t()('hero.nav.pricing')    }}</a>
            </div>
          </div>

          <!-- Taxi image -->
          <div class="car-zone">
            <div class="car-halo"></div>
            <div class="road-line"></div>
            <div class="car-badge speed-badge">
              <span>⚡</span> {{ t()('hero.car.speed') }}
            </div>
            <img class="car-img" src="images/taxiMain1.png" alt="Taxi CityRide" />
            <div class="car-badge rating-badge">
              <span>⭐</span> 4.9 / 5
            </div>
          </div>
        </div>

        <!-- ── FORMULAIRE ── -->
        <div class="bottom-zone" id="booking-form">
          <div class="booking-card">

            <div class="card-header">
              <div class="card-header-left">
                <div class="card-title">{{ t()('form.title') }}</div>
                <div class="card-subtitle">{{ t()('form.subtitle') }}</div>
              </div>
              <div class="tabs">
                <button
                  class="tab"
                  [ngClass]="{ active: tripType() === tab.value }"
                  *ngFor="let tab of tripTabs()"
                  (click)="tripType.set(tab.value)">
                  {{ tab.label }}
                </button>
              </div>
              <div class="taxi-counter">
                <div class="tc-dot"></div>
                <span class="tc-text">{{ availableTaxis }} {{ t()('form.counter') }}</span>
              </div>
            </div>

            <div class="form-row">

              <div class="field">
                <div class="field-label">{{ t()('form.label.pickup') }}</div>
                <div class="field-inner">
                  <input type="text" [placeholder]="t()('form.pickup')"
                         [(ngModel)]="pickup"
                         (ngModelChange)="bookingService.updateBooking({ pickup: $event })" />
                </div>
              </div>

              <div class="field">
                <div class="field-label">{{ t()('form.label.dropoff') }}</div>
                <div class="field-inner">
                  <input type="text" [placeholder]="t()('form.dropoff')"
                         [(ngModel)]="dropoff"
                         (ngModelChange)="bookingService.updateBooking({ dropoff: $event })" />
                </div>
              </div>

              <div class="field field-sm">
                <div class="field-label">{{ t()('form.label.date') }}</div>
                <div class="field-inner">
                  <input type="date" [(ngModel)]="date"
                         (ngModelChange)="bookingService.updateBooking({ date: $event })" />
                </div>
              </div>

              <div class="field field-sm">
                <div class="field-label">{{ t()('form.label.time') }}</div>
                <div class="field-inner">
                  <input type="time" [(ngModel)]="time" />
                </div>
              </div>

              <div class="field field-vehicle">
                <div class="field-label">{{ t()('form.label.vehicle') }}</div>
                <div class="vehicle-row">
                  <div
                    class="vehicle-btn"
                    [ngClass]="{ active: vehicle() === v.value }"
                    *ngFor="let v of vehicles()"
                    (click)="vehicle.set(v.value)">
                    <span class="vehicle-icon">{{ v.icon }}</span>
                    {{ v.label }}
                  </div>
                </div>
              </div>

              <div class="field field-submit">
                <div class="field-label">&nbsp;</div>
                <button class="btn-submit" (click)="submit()">
                  {{ t()('form.submit') }}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>

            </div>

            <div class="card-note">{{ t()('form.note') }}</div>
          </div>
        </div>

        <!-- ── STATS + DOTS ── -->
        <div class="bottom-bar">
          <div class="stats-bar">
            <div class="stat" *ngFor="let s of stats()">
              <div class="stat-val">{{ s.value }}<span>{{ s.suffix }}</span></div>
              <div class="stat-lbl">{{ s.label }}</div>
            </div>
          </div>
          <div class="slide-dots">
            <button
              class="dot-btn"
              [ngClass]="{ active: i === activeSlide() }"
              *ngFor="let s of slides; let i = index"
              (click)="activeSlide.set(i)">
            </button>
          </div>
        </div>

      </div>
    </section>
  `,
  styles: [`

    /* ══════════════════════
       HERO BASE
    ══════════════════════ */
    .hero {
      min-height: 100vh;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: center;
       background: #000;
      overflow: hidden;
      padding: 6.5rem 2rem 2rem;
    }

    /* Slides */
    .slides { position: absolute; inset: 0; }
    .slide {
      position: absolute; inset: 0;
      background-size: cover;
      background-position: center;
      opacity: 0;
      transition: opacity 1.6s ease;
      animation: kenburns 10s ease-in-out infinite alternate;
    }
    .slide.active { opacity: 1; }
    @keyframes kenburns {
      from { transform: scale(1);    background-position: 50% 50%; }
      to   { transform: scale(1.07); background-position: 55% 45%; }
    }

    .hero-overlay {
      position: absolute; inset: 0;
 

 background: rgba(0, 0, 0, 0.6);
      z-index: 1;
    }
    .bg-grid {
      position: absolute; inset: 0; z-index: 1;
      background-image:
        linear-gradient(rgba(226, 29, 29, 0.02) 1px, transparent 1px),
        linear-gradient(90deg, rgba(192, 15, 15, 0.02) 1px, transparent 1px);
      background-size: 64px 64px;
    }
    .bg-glow {
      position: absolute; top: -200px; right: -100px; z-index: 1;
      width: 650px; height: 650px; border-radius: 50%;
      background: radial-gradient(circle, rgba(245,166,35,.11) 0%, transparent 66%);
      pointer-events: none;
    }
    .bg-glow2 {
      position: absolute; bottom: -100px; left: -100px; z-index: 1;
      width: 420px; height: 420px; border-radius: 50%;
      background: radial-gradient(circle, rgba(23, 70, 146, 0.35) 0%, transparent 70%);
      pointer-events: none;
    }

    .container {
      max-width: 1280px; margin: 0 auto; width: 100%;
      position: relative; z-index: 2;
      display: flex; flex-direction: column; gap: 1.5rem;
    }

    /* ══════════════════════
       TOP BAR
    ══════════════════════ */
    .top-bar {
      display: flex; align-items: center;
      gap: .75rem; flex-wrap: wrap;
    }
    .rank-badge {
      display: inline-flex; align-items: center; gap: .5rem;
      background: rgba(245,166,35,.12);
      border: 1px solid rgba(245,166,35,.3);
      border-radius: 30px; padding: .35rem 1rem;
      font-size: .74rem; font-weight: 800;
      color: #f5a623; letter-spacing: .06em; text-transform: uppercase;
    }
    .rank-dot {
      width: 7px; height: 7px;
      border-radius: 50%; background: #f5a623;
    }
    .divider-v {
      width: 1px; height: 16px;
      background: rgba(255,255,255,.15);
    }
    .live-pill {
      display: inline-flex; align-items: center; gap: .45rem;
      background: rgba(34,197,94,.09);
      border: 1px solid rgba(34,197,94,.22);
      border-radius: 30px; padding: .3rem .85rem;
      font-size: .72rem; font-weight: 700; color: #4ade80;
    }
    .live-dot {
      width: 7px; height: 7px;
      border-radius: 50%; background: #4ade80;
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse {
      0%,100% { opacity:1; } 50% { opacity:.28; }
    }

    /* ══════════════════════
       TOP ZONE : texte + taxi
    ══════════════════════ */
    .top-zone {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      align-items: center;
      min-height: 380px;
    }

    /* Texte */
    .pretitle {
      font-size: .76rem; font-weight: 700;
      letter-spacing: .14em; text-transform: uppercase;
      color: rgba(255,255,255,.38); margin-bottom: .8rem;
    }
    h1 {
      font-size: clamp(2.4rem, 4.5vw, 3.6rem);
      font-weight: 900; color: #fff;
      line-height: 1.06; margin-bottom: 1.1rem;
    }
    em.gold { font-style: normal; color: #f5a623; }
    .thin   { font-weight: 300; color: rgba(255,255,255,.6); }
    .tagline {
      color: rgba(255,255,255,.48);
      font-size: .97rem; line-height: 1.75;
      margin-bottom: 1.75rem; max-width: 460px;
    }
    .tagline strong { color: rgba(255,255,255,.82); font-weight: 600; }

    .cta-row {
      display: flex; align-items: center;
      gap: .85rem; flex-wrap: wrap; margin-bottom: 1.25rem;
    }
    .btn-primary {
      display: inline-flex; align-items: center; gap: .6rem;
      padding: .85rem 1.65rem; background: #f5a623; color: #fff;
      border-radius: 12px; font-weight: 800; font-size: .9rem;
      border: none; cursor: pointer; text-decoration: none;
      transition: all .2s;
    }
    .btn-primary:hover { background: #e8953a; transform: translateY(-2px); }
    .btn-primary svg { width: 16px; height: 16px; }
    .btn-whatsapp {
      display: inline-flex; align-items: center; gap: .55rem;
      padding: .85rem 1.35rem;
      background: rgba(37,211,102,.11);
      border: 1px solid rgba(37,211,102,.24);
      color: #25d366; border-radius: 12px;
      font-weight: 700; font-size: .9rem;
      text-decoration: none; transition: all .2s;
    }
    .btn-whatsapp:hover { background: rgba(37,211,102,.2); }
    .btn-ghost {
      display: inline-flex; align-items: center; gap: .5rem;
      padding: .85rem 1.35rem;
      background: rgba(255,255,255,.055);
      border: 1px solid rgba(255,255,255,.11);
      color: rgba(255,255,255,.75); border-radius: 12px;
      font-weight: 700; font-size: .88rem;
      text-decoration: none; transition: all .2s;
    }
    .btn-ghost:hover { background: rgba(255,255,255,.1); }

    .nav-links {
      display: flex; align-items: center;
      gap: .5rem; flex-wrap: wrap;
    }
    .nav-link {
      font-size: .8rem; color: rgba(255,255,255,.38);
      text-decoration: none; font-weight: 500; transition: color .2s;
    }
    .nav-link:hover { color: #f5a623; }
    .nav-sep { color: rgba(255,255,255,.18); font-size: .7rem; }

    /* ══════════════════════
       ZONE TAXI (droite)
    ══════════════════════ */
    .car-zone {
      position: relative;
      display: flex; align-items: flex-end; justify-content: center;
      height: 340px;
    }
    .car-halo {
      position: absolute; bottom: 20px; left: 50%;
      transform: translateX(-50%);
      width: 80%; height: 60px;
      background: radial-gradient(ellipse, rgba(245,166,35,.4) 0%, transparent 70%);
      filter: blur(18px);
      border-radius: 50%;
    }
    .road-line {
      position: absolute; bottom: 18px; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(245,166,35,.5) 25%,
        rgba(245,166,35,.8) 50%,
        rgba(245,166,35,.5) 75%,
        transparent 100%
      );
    }
    .car-img {
      position: absolute;
      bottom: 18px;
      left: 50%; transform: translateX(-50%);
      width: min(520px, 100%);
      filter:
        drop-shadow(0 20px 50px rgba(0,0,0,.7))
        drop-shadow(0 0 40px rgba(245,166,35,.18));
      animation: float 4.5s ease-in-out infinite;
    }
    @keyframes float {
      0%,100% { transform: translateX(-50%) translateY(0);     }
      50%      { transform: translateX(-50%) translateY(-14px); }
    }

    /* Badges sur la voiture */
    .car-badge {
      position: absolute;
      display: inline-flex; align-items: center; gap: .4rem;
      border-radius: 24px; padding: .38rem .9rem;
      font-size: .74rem; font-weight: 700;
      animation: badge-float 3.5s ease-in-out infinite;
      z-index: 3;
    }
    .speed-badge {
      top: 30px; left: 10%;
      background: rgba(245,166,35,.15);
      border: 1px solid rgba(245,166,35,.32);
      color: #f5a623;
      animation-delay: 0s;
    }
    .rating-badge {
      top: 30px; right: 8%;
      background: rgba(34,197,94,.1);
      border: 1px solid rgba(34,197,94,.28);
      color: #4ade80;
      animation-delay: 1.8s;
    }
    @keyframes badge-float {
      0%,100% { transform: translateY(0); }
      50%      { transform: translateY(-8px); }
    }

    /* ══════════════════════
       BOOKING FORM (centré en bas)
    ══════════════════════ */
    .bottom-zone {
      display: flex;
      justify-content: center;
    }

    .booking-card {
      width: 100%;
      max-width: 1100px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255,255,255,.09);
      border-radius: 24px;
      padding: 1.5rem 2rem;
      backdrop-filter: blur(20px);
      box-shadow: 0 32px 80px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.06);
    }

    /* Header de la carte */
    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
   
    }
    .card-title {
      font-size: 1rem; font-weight: 800; color: #fff;
    }
    .card-subtitle {
      font-size: .72rem; color: rgba(255,255,255,.35); margin-top: .15rem;
    }

    /* Tabs dans le header */
    .tabs {
      display: flex;
      background: rgba(255,255,255,.05);
      border-radius: 10px; padding: 3px; gap: 2px;
    }
    .tab {
      padding: .45rem 1.1rem; border-radius: 8px;
      font-size: .78rem; font-weight: 700;
      color: rgba(255,255,255,.38);
      cursor: pointer; border: none; background: none; transition: all .2s;
      white-space: nowrap;
    }
    .tab.active { background: #f5a623; color: #fff; }

    .taxi-counter {
      display: flex; align-items: center; gap: .5rem;
      background: rgba(34,197,94,.09);
      border: 1px solid rgba(34,197,94,.2);
      border-radius: 20px; padding: .3rem .8rem;
      flex-shrink: 0;
    }
    .tc-dot {
      width: 7px; height: 7px;
      border-radius: 50%; background: #4ade80;
      animation: pulse 1.5s infinite;
    }
    .tc-text { font-size: .72rem; font-weight: 700; color: #4ade80; }

    /* ── Ligne de champs ── */
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr 160px 130px 200px auto;
      gap: .85rem;
      align-items: end;
    }

    .field { display: flex; flex-direction: column; gap: .35rem; }
    .field-sm  {}
    .field-submit {}

    .field-label {
      font-size: .67rem; font-weight: 700;
      letter-spacing: .06em; text-transform: uppercase;
      color: rgba(255,255,255,.35);
    }
    .field-inner {
      display: flex; align-items: center;
      background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 12px; padding: .72rem 1rem;
      transition: border-color .2s;
    }
    .field-inner:focus-within { border-color: rgba(245,166,35,.5); }
    .field-inner input {
      background: none; border: none; outline: none;
      flex: 1; color: #fff; font-size: .9rem; width: 100%;
    }
    .field-inner input::placeholder { color: rgba(255,255,255,.24); }
    .field-inner input::-webkit-calendar-picker-indicator {
      filter: invert(.6);
    }

    /* Sélecteur véhicule inline */
    .vehicle-row {
      display: flex; gap: .4rem;
    }
    .vehicle-btn {
      flex: 1; padding: .55rem .3rem;
      border-radius: 10px;
      border: 1px solid rgba(255,255,255,.1);
      background: rgba(255,255,255,.05);
      color: rgba(255,255,255,.45);
      font-size: .7rem; font-weight: 700;
      text-align: center; cursor: pointer; transition: all .2s;
      white-space: nowrap;
    }
    .vehicle-btn.active {
      border-color: rgba(245,166,35,.5);
      background: rgba(245,166,35,.14);
      color: #f5a623;
    }
    .vehicle-icon { font-size: 1.1rem; display: block; margin-bottom: .15rem; }

    /* Bouton submit */
    .btn-submit {
      width: 100%; height: 100%;
      padding: .72rem 1.25rem;
      background: linear-gradient(135deg, #f5a623 0%, #e07b1a 100%);
      color: #fff; border: none; border-radius: 12px;
      font-size: .9rem; font-weight: 800; cursor: pointer;
      transition: all .2s;
      display: flex; align-items: center; justify-content: center; gap: .5rem;
      white-space: nowrap;
      box-shadow: 0 8px 24px rgba(245,166,35,.3);
    }
    .btn-submit:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 32px rgba(245,166,35,.45);
    }
    .btn-submit svg { width: 16px; height: 16px; flex-shrink: 0; }

    .card-note {
      text-align: center;
      font-size: .68rem; color: rgba(255,255,255,.22);
      margin-top: 1rem;
      letter-spacing: .02em;
    }

    /* ══════════════════════
       BOTTOM BAR
    ══════════════════════ */
    .bottom-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem; flex-wrap: wrap;
    }
    .stats-bar {
      display: flex; gap: 0;
      border: 1px solid rgba(255,255,255,.07);
      border-radius: 14px; overflow: hidden;
      background: rgba(255,255,255,.025);
    }
    .stat {
      padding: .9rem 1.5rem;
      border-right: 1px solid rgba(255,255,255,.07);
      text-align: center;
    }
    .stat:last-child { border-right: none; }
    .stat-val {
      font-size: 1.45rem; font-weight: 900;
      color: #fff; line-height: 1;
    }
    .stat-val span { color: #f5a623; }
    .stat-lbl {
      font-size: .66rem; color: rgba(255,255,255,.3);
      margin-top: .28rem; letter-spacing: .05em;
    }

    .slide-dots { display: flex; gap: .5rem; }
    .dot-btn {
      width: 8px; height: 8px; border-radius: 4px;
      border: none; cursor: pointer;
      background: rgba(255,255,255,.2);
      transition: all .3s;
    }
    .dot-btn.active { width: 24px; background: #f5a623; }

    /* ══════════════════════
       RESPONSIVE
    ══════════════════════ */
    @media (max-width: 1100px) {
      .form-row {
        grid-template-columns: 1fr 1fr 1fr 1fr;
      }
      .field-vehicle { grid-column: 1 / 3; }
      .field-submit  { grid-column: 3 / 5; }
    }
    @media (max-width: 900px) {
      .top-zone { grid-template-columns: 1fr; }
      .car-zone { height: 220px; }
      .car-img  { width: min(440px, 90%); }
      .form-row {
        grid-template-columns: 1fr 1fr;
      }
      .field-vehicle { grid-column: 1 / 3; }
      .field-submit  { grid-column: 1 / 3; }
    }
    @media (max-width: 600px) {
      .hero { padding: 5.5rem 1.25rem 1.5rem; }
      .form-row { grid-template-columns: 1fr; }
      .field-vehicle, .field-submit { grid-column: auto; }
      .card-header { flex-direction: column; align-items: flex-start; }
      .tabs { flex-wrap: wrap; }
      .cta-row { flex-direction: column; }
      .btn-primary, .btn-whatsapp, .btn-ghost { justify-content: center; }
      .booking-card { padding: 1.25rem; }
      .stats-bar { flex-wrap: wrap; }
      .stat { min-width: 50%; }
    }

  `],
})
export class HeroComponent {
 bookingService = inject(BookingService);
  private i18n   = inject(TranslationService);
  readonly t     = this.i18n.t;  // computed signal réactif

  pickup  = '';
  dropoff = '';
  date    = '';
  time    = '';

  activeSlide    = signal(0);
  tripType       = signal<TripType>('aller');
  vehicle        = signal<VehicleType>('standard');
  availableTaxis = 12;

  slides = [
    'images/bourguiba-tunis.jpg',
    'images/aeroport_tunis_carthage_1565881501.gif',
    'images/sidi-bou-said-tunisie.jpg',
    'images/utm-1100.png',
    'images/tunis-tunisia-august-6-2023-600nw-2348399263.webp',
    'images/istockphoto-1255791156-612x612.jpg', 
  ];

  // ✅ computed : se recalcule quand la langue change
  tripTabs = computed(() => [
    { label: this.t()('form.tab.aller'),      value: 'aller'      as TripType },
    { label: this.t()('form.tab.retour'),     value: 'retour'     as TripType },
    { label: this.t()('form.tab.enterprise'), value: 'entreprise' as TripType },
  ]);

  vehicles = computed(() => [
    { icon: '🚗', label: this.t()('form.vehicle.std'),  value: 'standard' as VehicleType },
    { icon: '⭐', label: this.t()('form.vehicle.prem'), value: 'premium'  as VehicleType },
    { icon: '✈️', label: this.t()('form.vehicle.air'),  value: 'aeroport' as VehicleType },
  ]);

  stats = computed(() => [
    { value: '500', suffix: '+',  label: this.t()('stats.taxis')   },
    { value: '50',  suffix: 'K+', label: this.t()('stats.courses') },
    { value: '300', suffix: '+',  label: this.t()('stats.clients') },
    { value: '4.9', suffix: '★',  label: this.t()('stats.rating')  },
  ]);

  constructor() {
    setInterval(() => {
      this.activeSlide.update(i => (i + 1) % this.slides.length);
    }, 4000);
  }

  scrollToForm() {
    document.getElementById('booking-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  submit() {
    this.bookingService.updateBooking({
      pickup:      this.pickup,
      dropoff:     this.dropoff,
      date:        `${this.date}T${this.time}`,
      vehicleType: this.vehicle(),
    });
    this.bookingService.submit();
  }
}