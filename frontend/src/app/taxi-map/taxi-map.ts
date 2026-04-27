import {
  Component, OnInit, OnDestroy, signal,
  computed, ChangeDetectorRef
} from '@angular/core';
import { NgFor, NgClass, NgIf, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import * as L from 'leaflet';

export interface TaxiDriver {
  id: number;
  name: string;
  plate: string;
  model: string;
  color: string;
  status: 'Disponible' | 'En course' | 'Hors ligne';
  rating: number;
  lat: number;
  lng: number;
  speed: number;        // km/h
  trips: number;
  phone: string;
  photo: string;        // initiales
}

const TUNIS_CENTER: [number, number] = [36.8065, 10.1815];

const NAMES = [
  'Khaled Trabelsi','Mohamed Ben Ali','Sami Chaabane','Nizar Hamdi',
  'Aymen Ferchichi','Hatem Boughanmi','Walid Nasri','Bilel Jaber',
  'Riadh Mrad','Amine Sfaxi','Hedi Zouari','Tarek Dridi',
];
const MODELS = [
  'Toyota Corolla','Hyundai Accent','Kia Rio',
  'Volkswagen Polo','Renault Clio','Peugeot 208',
];
const COLORS = ['#f5a623','#4ade80','#60a5fa','#f87171','#a78bfa'];
const STATUSES: TaxiDriver['status'][] = ['Disponible','En course','Hors ligne'];

@Component({
  selector: 'app-taxi-map',
  standalone: true,
  imports: [NgFor, NgClass, NgIf, DecimalPipe, FormsModule, RouterLink],
  template: `
    <div class="page">

      <!-- ── SIDEBAR ── -->
      <aside class="sidebar" [ngClass]="{ collapsed: sidebarCollapsed() }">

        <!-- Header sidebar -->
        <div class="sb-header">
          <div class="sb-logo">
            <span class="logo-dot"></span>
            <span>CityRide</span>
            <span class="live-badge">LIVE</span>
          </div>
          <button class="collapse-btn" (click)="toggleSidebar()">
            {{ sidebarCollapsed() ? '›' : '‹' }}
          </button>
        </div>

        <div class="sb-body" *ngIf="!sidebarCollapsed()">

          <!-- Ma position -->
          <div class="sb-section">
            <div class="sb-section-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg>
              Ma position
            </div>
            <div class="location-btns">
              <button class="loc-btn" (click)="locateUser()">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg>
                Ma position
              </button>
              <button class="loc-btn" (click)="centerMap()">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
                Centre carte
              </button>
            </div>
            <div class="location-status" [ngClass]="locationStatus()">
              {{ locationMsg() }}
            </div>
          </div>

          <!-- Détail taxi sélectionné -->
          <div class="sb-section detail-panel" *ngIf="selected()">
            <div class="detail-header">
              <div class="detail-avatar"
                   [style.background]="selected()!.color">
                {{ selected()!.photo }}
              </div>
              <div class="detail-info">
                <div class="detail-name">{{ selected()!.name }}</div>
                <div class="detail-model">{{ selected()!.model }}</div>
              </div>
              <button class="close-btn" (click)="selected.set(null)">✕</button>
            </div>

            <div class="detail-grid">
              <div class="detail-item">
                <span class="di-label">Plaque</span>
                <span class="di-val">{{ selected()!.plate }}</span>
              </div>
              <div class="detail-item">
                <span class="di-label">Statut</span>
                <span class="status-pill" [ngClass]="statusClass(selected()!.status)">
                  {{ selected()!.status }}
                </span>
              </div>
              <div class="detail-item">
                <span class="di-label">Note</span>
                <span class="di-val rating">
                  ★ {{ selected()!.rating | number:'1.1-1' }} / 5
                </span>
              </div>
              <div class="detail-item">
                <span class="di-label">Vitesse</span>
                <span class="di-val">{{ selected()!.speed }} km/h</span>
              </div>
              <div class="detail-item">
                <span class="di-label">Courses</span>
                <span class="di-val">{{ selected()!.trips }}</span>
              </div>
              <div class="detail-item">
                <span class="di-label">Distance</span>
                <span class="di-val">{{ distanceTo(selected()!) }}</span>
              </div>
              <div class="detail-item">
                <span class="di-label">Estimation</span>
                <span class="di-val">{{ etaTo(selected()!) }}</span>
              </div>
            </div>

            <button class="call-btn" (click)="callTaxi(selected()!)">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z"/>
              </svg>
              Appeler le taxi
            </button>
          </div>

          <!-- Liste taxis -->
          <div class="sb-section">
            <div class="sb-section-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 5v4h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              Taxis en direct
              <span class="count-badge">{{ taxis().length }}</span>
            </div>

            <!-- Filtres -->
            <div class="filter-row">
              <button class="filter-btn"
                [ngClass]="{ active: statusFilter() === null }"
                (click)="statusFilter.set(null)">Tous</button>
              <button class="filter-btn"
                [ngClass]="{ active: statusFilter() === 'Disponible' }"
                (click)="statusFilter.set('Disponible')">Dispo</button>
              <button class="filter-btn"
                [ngClass]="{ active: statusFilter() === 'En course' }"
                (click)="statusFilter.set('En course')">En course</button>
            </div>

            <div class="taxi-list">
              <div
                class="taxi-item"
                [ngClass]="{ selected: selected()?.id === t.id }"
                *ngFor="let t of filteredTaxis()"
                (click)="selectTaxi(t)">

                <div class="ti-avatar" [style.background]="t.color">
                  {{ t.photo }}
                </div>
                <div class="ti-info">
                  <div class="ti-name">{{ t.name }}</div>
                  <div class="ti-sub">{{ t.model }} · {{ t.plate }}</div>
                </div>
                <div class="ti-right">
                  <span class="status-dot" [ngClass]="statusClass(t.status)"></span>
                  <span class="ti-dist">{{ distanceTo(t) }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Réservation rapide -->
          <div class="sb-section">
            <div class="sb-section-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
              Réserver un taxi
            </div>
            <div class="booking-mini">
              <div class="bm-field">
                <label>D'où partez-vous ?</label>
                <input type="text" placeholder="Adresse de départ" [(ngModel)]="bookFrom" />
              </div>
              <div class="bm-field">
                <label>Où allez-vous ?</label>
                <input type="text" placeholder="Destination" [(ngModel)]="bookTo" />
              </div>
              <div class="bm-row">
                <div class="bm-field">
                  <label>Date</label>
                  <input type="date" [(ngModel)]="bookDate" />
                </div>
                <div class="bm-field">
                  <label>Heure</label>
                  <input type="time" [(ngModel)]="bookTime" />
                </div>
              </div>
              <button class="bm-submit" (click)="reserve()">
                Réserver ma course →
              </button>
            </div>
          </div>

        </div>
      </aside>

      <!-- ── CARTE ── -->
      <div class="map-area">
        <div id="map"></div>

        <!-- Top bar flottant -->
      <div class="map-topbar">
  <a routerLink="/" class="back-btn">← Retour au site</a>

  <div class="map-title">
    <span class="live-dot-map"></span>
    Suivi en temps réel · {{ taxis().length }} taxis actifs
  </div>

  <div class="refresh-info">
    Actualisation dans <strong>{{ countdown() }}s</strong>
  </div>

  <!-- ← Ajoute ici -->
  <button class="tile-switch-btn" (click)="switchTile()">
    <span *ngIf="currentTile() === 'osm'">🛰️ Satellite</span>
    <span *ngIf="currentTile() === 'satellite'">🗺️ Carte</span>
  </button>
</div>

        <!-- Légende -->
        <div class="map-legend">
          <div class="leg-item">
            <span class="leg-dot available"></span> Disponible
          </div>
          <div class="leg-item">
            <span class="leg-dot busy"></span> En course
          </div>
          <div class="leg-item">
            <span class="leg-dot offline"></span> Hors ligne
          </div>
        </div>

        <!-- Zoom controls custom -->
        <div class="zoom-ctrl">
          <button (click)="zoomIn()">+</button>
          <button (click)="zoomOut()">−</button>
        </div>
      </div>

    </div>
  `,
  styles: [`

    /* ── Page ── */
    :host { display: block; height: 100vh; }
    .page {
      display: flex; height: 100vh; overflow: hidden;
      background: #0b0f1e; font-family: 'Inter', sans-serif;
    }

    /* ══════════════════════
       SIDEBAR
    ══════════════════════ */
    .sidebar {
      width: 340px; min-width: 340px;
      background: #0d1120;
      border-right: 1px solid rgba(255,255,255,.07);
      display: flex; flex-direction: column;
      overflow: hidden;
      transition: width .3s, min-width .3s;
      z-index: 10;
    }
    .sidebar.collapsed {
      width: 48px; min-width: 48px;
    }

    /* Header sidebar */
    .sb-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 1.1rem 1rem;
      border-bottom: 1px solid rgba(255,255,255,.07);
      background: #080c1a;
      flex-shrink: 0;
    }
    .sb-logo {
      display: flex; align-items: center; gap: .55rem;
      font-size: .95rem; font-weight: 800; color: #fff;
      white-space: nowrap; overflow: hidden;
    }
    .logo-dot {
      width: 10px; height: 10px; border-radius: 50%;
      background: #f5a623; flex-shrink: 0;
    }
    .live-badge {
      background: rgba(74,222,128,.15);
      border: 1px solid rgba(74,222,128,.3);
      color: #4ade80; font-size: .6rem; font-weight: 800;
      letter-spacing: .08em; padding: .15rem .5rem;
      border-radius: 20px;
    }
    .collapse-btn {
      background: rgba(255,255,255,.06);
      border: 1px solid rgba(255,255,255,.1);
      color: rgba(255,255,255,.6); border-radius: 8px;
      width: 28px; height: 28px;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; font-size: 1.1rem; flex-shrink: 0;
      transition: all .2s;
    }
    .collapse-btn:hover { background: rgba(255,255,255,.12); color: #fff; }

    /* Body */
    .sb-body {
      flex: 1; overflow-y: auto; padding: .5rem 0;
    }
    .sb-body::-webkit-scrollbar { width: 4px; }
    .sb-body::-webkit-scrollbar-track { background: transparent; }
    .sb-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,.12); border-radius: 4px; }

    .sb-section {
      padding: 1rem;
      border-bottom: 1px solid rgba(255,255,255,.05);
    }
    .sb-section-title {
      display: flex; align-items: center; gap: .5rem;
      font-size: .72rem; font-weight: 700;
      letter-spacing: .08em; text-transform: uppercase;
      color: rgba(255,255,255,.35); margin-bottom: .75rem;
    }
    .count-badge {
      margin-left: auto;
      background: rgba(245,166,35,.15);
      color: #f5a623; font-size: .68rem; font-weight: 800;
      padding: .15rem .5rem; border-radius: 20px;
    }

    /* Location */
    .location-btns {
      display: flex; gap: .5rem; margin-bottom: .6rem;
    }
    .loc-btn {
      flex: 1; display: flex; align-items: center; justify-content: center; gap: .4rem;
      padding: .55rem; border-radius: 10px;
      background: rgba(255,255,255,.06);
      border: 1px solid rgba(255,255,255,.1);
      color: rgba(255,255,255,.7); font-size: .78rem; font-weight: 600;
      cursor: pointer; transition: all .2s;
    }
    .loc-btn:hover { background: rgba(245,166,35,.15); border-color: rgba(245,166,35,.3); color: #f5a623; }
    .location-status {
      font-size: .75rem; padding: .4rem .6rem;
      border-radius: 8px; color: rgba(255,255,255,.5);
    }
    .location-status.ok { background: rgba(74,222,128,.1); color: #4ade80; }
    .location-status.err { background: rgba(248,113,113,.1); color: #f87171; }

    /* ── Detail panel ── */
    .detail-panel {
      background: rgba(245,166,35,.04);
      border: 1px solid rgba(245,166,35,.15) !important;
      border-radius: 14px; margin: .5rem;
      padding: 1rem !important;
    }
    .detail-header {
      display: flex; align-items: center; gap: .75rem; margin-bottom: 1rem;
    }
    .detail-avatar {
      width: 44px; height: 44px; border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: .9rem; font-weight: 800; color: #fff; flex-shrink: 0;
    }
    .detail-name { font-size: .95rem; font-weight: 700; color: #fff; }
    .detail-model { font-size: .78rem; color: rgba(255,255,255,.4); margin-top: .1rem; }
    .close-btn {
      margin-left: auto; background: rgba(255,255,255,.08);
      border: 1px solid rgba(255,255,255,.12);
      color: rgba(255,255,255,.5); border-radius: 8px;
      width: 28px; height: 28px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      font-size: .85rem; transition: all .2s;
    }
    .close-btn:hover { background: rgba(248,113,113,.15); color: #f87171; }

    .detail-grid {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: .5rem; margin-bottom: 1rem;
    }
    .detail-item {
      background: rgba(255,255,255,.04);
      border-radius: 8px; padding: .5rem .7rem;
    }
    .di-label {
      display: block; font-size: .65rem; font-weight: 700;
      letter-spacing: .06em; text-transform: uppercase;
      color: rgba(255,255,255,.3); margin-bottom: .2rem;
    }
    .di-val {
      font-size: .85rem; font-weight: 600; color: rgba(255,255,255,.85);
    }
    .di-val.rating { color: #f5a623; }

    .call-btn {
      width: 100%; display: flex; align-items: center; justify-content: center; gap: .5rem;
      padding: .7rem; background: rgba(74,222,128,.12);
      border: 1px solid rgba(74,222,128,.25);
      color: #4ade80; border-radius: 10px;
      font-size: .85rem; font-weight: 700; cursor: pointer; transition: all .2s;
    }
    .call-btn:hover { background: rgba(74,222,128,.22); }

    /* Status pills */
    .status-pill {
      display: inline-block; font-size: .7rem; font-weight: 700;
      padding: .2rem .55rem; border-radius: 20px;
    }
    .status-pill.available, .status-dot.available {
      background: rgba(74,222,128,.15); color: #4ade80;
    }
    .status-pill.busy, .status-dot.busy {
      background: rgba(245,166,35,.15); color: #f5a623;
    }
    .status-pill.offline, .status-dot.offline {
      background: rgba(248,113,113,.15); color: #f87171;
    }

    /* Filter */
    .filter-row {
      display: flex; gap: .4rem; margin-bottom: .75rem; flex-wrap: wrap;
    }
    .filter-btn {
      padding: .3rem .75rem; border-radius: 20px;
      background: rgba(255,255,255,.05);
      border: 1px solid rgba(255,255,255,.1);
      color: rgba(255,255,255,.45); font-size: .73rem; font-weight: 700;
      cursor: pointer; transition: all .2s;
    }
    .filter-btn.active {
      background: rgba(245,166,35,.15);
      border-color: rgba(245,166,35,.35); color: #f5a623;
    }

    /* Taxi list */
    .taxi-list {
      display: flex; flex-direction: column; gap: .4rem;
      max-height: 300px; overflow-y: auto;
    }
    .taxi-list::-webkit-scrollbar { width: 3px; }
    .taxi-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,.1); border-radius: 4px; }

    .taxi-item {
      display: flex; align-items: center; gap: .7rem;
      padding: .6rem .75rem; border-radius: 10px;
      background: rgba(255,255,255,.03);
      border: 1px solid rgba(255,255,255,.06);
      cursor: pointer; transition: all .2s;
    }
    .taxi-item:hover { background: rgba(255,255,255,.07); border-color: rgba(245,166,35,.2); }
    .taxi-item.selected {
      background: rgba(245,166,35,.1);
      border-color: rgba(245,166,35,.35);
    }
    .ti-avatar {
      width: 34px; height: 34px; border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-size: .75rem; font-weight: 800; color: #fff; flex-shrink: 0;
    }
    .ti-name { font-size: .83rem; font-weight: 600; color: rgba(255,255,255,.85); }
    .ti-sub  { font-size: .72rem; color: rgba(255,255,255,.35); margin-top: .1rem; }
    .ti-right {
      margin-left: auto; display: flex; flex-direction: column;
      align-items: flex-end; gap: .25rem;
    }
    .status-dot {
      width: 8px; height: 8px; border-radius: 50%; display: block;
    }
    .ti-dist { font-size: .7rem; color: rgba(255,255,255,.35); }

    /* Booking mini */
    .booking-mini { display: flex; flex-direction: column; gap: .6rem; }
    .bm-field { display: flex; flex-direction: column; gap: .25rem; }
    .bm-field label {
      font-size: .68rem; font-weight: 700; letter-spacing: .06em;
      text-transform: uppercase; color: rgba(255,255,255,.35);
    }
    .bm-field input {
      background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 10px; padding: .6rem .85rem;
      color: #fff; font-size: .85rem; outline: none;
      transition: border-color .2s;
    }
    .bm-field input:focus { border-color: rgba(245,166,35,.5); }
    .bm-field input::placeholder { color: rgba(255,255,255,.25); }
    .bm-field input::-webkit-calendar-picker-indicator { filter: invert(.5); }
    .bm-row { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; }
    .bm-submit {
      width: 100%; padding: .75rem;
      background: linear-gradient(135deg, #f5a623, #e07b1a);
      color: #fff; border: none; border-radius: 10px;
      font-size: .88rem; font-weight: 800; cursor: pointer;
      transition: all .2s;
      box-shadow: 0 6px 20px rgba(245,166,35,.3);
    }
    .bm-submit:hover { opacity: .9; transform: translateY(-1px); }

    /* ══════════════════════
       MAP AREA
    ══════════════════════ */
    .map-area {
      flex: 1; position: relative; overflow: hidden;
    }
    #map { width: 100%; height: 100%; z-index: 1; }

    /* Top bar flottant */
    .map-topbar {
      position: absolute; top: 1rem; left: 1rem; right: 1rem;
      z-index: 400;
      display: flex; align-items: center; justify-content: space-between;
      background: rgba(8,12,28,.82);
      border: 1px solid rgba(255,255,255,.08);
      border-radius: 14px; padding: .6rem 1.1rem;
      backdrop-filter: blur(12px);
      gap: 1rem; flex-wrap: wrap;
    }
    .back-btn {
      display: inline-flex; align-items: center; gap: .4rem;
      color: rgba(255,255,255,.65); text-decoration: none;
      font-size: .82rem; font-weight: 600; transition: color .2s;
    }
    .back-btn:hover { color: #f5a623; }
    .map-title {
      display: flex; align-items: center; gap: .5rem;
      font-size: .82rem; font-weight: 700; color: rgba(255,255,255,.8);
    }
    .live-dot-map {
      width: 8px; height: 8px; border-radius: 50%;
      background: #4ade80; display: inline-block;
      animation: pulse 1.5s infinite;
    }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }
    .refresh-info { font-size: .78rem; color: rgba(255,255,255,.38); }
    .refresh-info strong { color: #f5a623; }

    /* Légende */
    .map-legend {
      position: absolute; bottom: 2rem; left: 1rem;
      z-index: 400;
      background: rgba(8,12,28,.82);
      border: 1px solid rgba(255,255,255,.08);
      border-radius: 12px; padding: .6rem 1rem;
      display: flex; gap: 1rem;
      backdrop-filter: blur(12px);
    }
    .leg-item {
      display: flex; align-items: center; gap: .4rem;
      font-size: .75rem; color: rgba(255,255,255,.6);
    }
    .leg-dot {
      width: 10px; height: 10px; border-radius: 50%;
    }
    .leg-dot.available { background: #4ade80; }
    .leg-dot.busy      { background: #f5a623; }
    .leg-dot.offline   { background: #f87171; }

    /* Zoom custom */
    .zoom-ctrl {
      position: absolute; bottom: 2rem; right: 1rem;
      z-index: 400; display: flex; flex-direction: column; gap: .35rem;
    }
    .zoom-ctrl button {
      width: 36px; height: 36px;
      background: rgba(8,12,28,.88);
      border: 1px solid rgba(255,255,255,.1);
      color: rgba(255,255,255,.75); border-radius: 10px;
      font-size: 1.2rem; cursor: pointer; transition: all .2s;
      display: flex; align-items: center; justify-content: center;
    }
    .zoom-ctrl button:hover {
      background: rgba(245,166,35,.2); border-color: rgba(245,166,35,.35); color: #f5a623;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .sidebar { width: 100%; min-width: 100%; max-height: 45vh; position: absolute; bottom: 0; border-top: 1px solid rgba(255,255,255,.08); }
      .map-area { height: 55vh; }
      .sidebar.collapsed { max-height: 48px; }
    }

  `],
})
export class TaxiMapComponent implements OnInit, OnDestroy {

  /* ── State ── */
  taxis            = signal<TaxiDriver[]>([]);
  selected         = signal<TaxiDriver | null>(null);
  sidebarCollapsed = signal(false);
  statusFilter     = signal<TaxiDriver['status'] | null>(null);
  countdown        = signal(30);
  locationStatus   = signal<'ok' | 'err' | ''>('');
  locationMsg      = signal('Cliquez pour obtenir votre position');

  filteredTaxis = computed(() => {
    const f = this.statusFilter();
    return f ? this.taxis().filter(t => t.status === f) : this.taxis();
  });

  /* Booking */
  bookFrom = '';
  bookTo   = '';
  bookDate = new Date().toISOString().split('T')[0];
  bookTime = new Date().toTimeString().slice(0,5);

  /* Leaflet */
  private map!: L.Map;
  private markers = new Map<number, L.Marker>();
  private userMarker: L.Marker | null = null;
  private userLat = 0;
  private userLng = 0;


  currentTile = signal<'osm' | 'satellite'>('osm');
private tileLayer!: L.TileLayer;

private tiles = {
  osm: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© OpenStreetMap contributors'
  },
  satellite: {
    url: 'https://tiles.stadiamaps.com/tiles/alidade_satellite/{z}/{x}/{y}{r}.jpg',
    attribution: '© Stadia Maps'
  }
};

  /* Timers */
  private refreshTimer: any;
  private countdownTimer: any;

  constructor(private cdr: ChangeDetectorRef) {}

  /* ─────────────────────────────────
     INIT
  ───────────────────────────────── */
  ngOnInit() {
    this.initMap();
    this.generateFakeData();
    this.startRefresh();
    this.startCountdown();
    // Fix icône Leaflet par défaut
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    });
  }

  ngOnDestroy() {
    clearInterval(this.refreshTimer);
    clearInterval(this.countdownTimer);
    this.map?.remove();
  }

  /* ─────────────────────────────────
     CARTE LEAFLET
  ───────────────────────────────── */
 private initMap() {
  setTimeout(() => {
    this.map = L.map('map', {
      center: TUNIS_CENTER,
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
    });

    // ← stocke dans tileLayer
    this.tileLayer = L.tileLayer(
      this.tiles.osm.url,
      { maxZoom: 19, attribution: this.tiles.osm.attribution }
    ).addTo(this.map);

    L.control.attribution({
      prefix: '© OpenStreetMap contributors'
    }).addTo(this.map);

    this.renderMarkers();
  }, 100);
}
  /* ─────────────────────────────────
     ICÔNE SVG TAXI
  ───────────────────────────────── */
  private taxiIcon(taxi: TaxiDriver): L.DivIcon {
    const colorMap: Record<TaxiDriver['status'], string> = {
      'Disponible': '#4ade80',
      'En course':  '#f5a623',
      'Hors ligne': '#f87171',
    };
    const c = colorMap[taxi.status];
    const pulse = taxi.status === 'Disponible'
      ? `<div style="position:absolute;top:-4px;left:-4px;width:52px;height:52px;border-radius:50%;background:${c};opacity:.25;animation:ripple 2s linear infinite"></div>` : '';

    return L.divIcon({
      className: '',
      iconSize: [44, 52],
      iconAnchor: [22, 52],
      popupAnchor: [0, -54],
      html: `
        <style>
          @keyframes ripple{0%{transform:scale(.6);opacity:.4}100%{transform:scale(1.4);opacity:0}}
        </style>
        <div style="position:relative;width:44px;height:52px;cursor:pointer">
          ${pulse}
          <div style="
            position:absolute;top:0;left:0;width:44px;height:44px;
            background:#0d1120;border:2.5px solid ${c};
            border-radius:50% 50% 50% 0;transform:rotate(-45deg);
            box-shadow:0 4px 16px rgba(0,0,0,.5)">
          </div>
          <div style="
            position:absolute;top:6px;left:6px;width:32px;height:32px;
            border-radius:50%;background:${c}22;
            display:flex;align-items:center;justify-content:center;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${c}">
              <path d="M3 11l1-4h16l1 4H3zm0 0v5a1 1 0 001 1h1a2 2 0 004 0h6a2 2 0 004 0h1a1 1 0 001-1v-5H3zm4 6a1 1 0 110-2 1 1 0 010 2zm10 0a1 1 0 110-2 1 1 0 010 2z"/>
            </svg>
          </div>
          <div style="
            position:absolute;bottom:0;left:50%;transform:translateX(-50%);
            font-size:8px;font-weight:800;color:${c};
            background:#0d1120;border:1px solid ${c};
            border-radius:4px;padding:1px 4px;white-space:nowrap">
            ${taxi.plate.slice(-6)}
          </div>
        </div>
      `,
    });
  }

  /* ─────────────────────────────────
     MARQUEURS
  ───────────────────────────────── */
  private renderMarkers() {
    if (!this.map) return;

    const current = this.taxis();
    const existing = new Set(this.markers.keys());

    current.forEach(taxi => {
      if (this.markers.has(taxi.id)) {
        // Mettre à jour position + icône
        const m = this.markers.get(taxi.id)!;
        m.setLatLng([taxi.lat, taxi.lng]);
        m.setIcon(this.taxiIcon(taxi));
        existing.delete(taxi.id);
      } else {
        // Nouveau marqueur
        const m = L.marker([taxi.lat, taxi.lng], { icon: this.taxiIcon(taxi) })
          .addTo(this.map)
          .on('click', () => { this.selectTaxi(taxi); this.cdr.detectChanges(); });
        this.markers.set(taxi.id, m);
      }
    });

    // Supprimer anciens marqueurs
    existing.forEach(id => {
      this.markers.get(id)?.remove();
      this.markers.delete(id);
    });
  }

  /* ─────────────────────────────────
     DONNÉES FAKE
  ───────────────────────────────── */
  generateFakeData() {
    const count = 25;
    const prev  = this.taxis();

    const next: TaxiDriver[] = Array.from({ length: count }, (_, i) => {
      const old = prev.find(t => t.id === i + 1);
      const latBase  = old ? old.lat  : TUNIS_CENTER[0] + (Math.random() - .5) * .08;
      const lngBase  = old ? old.lng  : TUNIS_CENTER[1] + (Math.random() - .5) * .1;
      const statIdx  = Math.floor(Math.random() * 3);
      const name     = NAMES[i % NAMES.length];
      const initials = name.split(' ').map(n => n[0]).join('').slice(0,2);

      return {
        id:     i + 1,
        name,
        plate:  `TN ${String(Math.floor(Math.random()*99)).padStart(2,'0')}-${String(Math.floor(Math.random()*9999)).padStart(4,'0')}`,
        model:  MODELS[i % MODELS.length],
        color:  COLORS[i % COLORS.length],
        status: STATUSES[statIdx],
        rating: +(3 + Math.random() * 2).toFixed(1),
        lat:    latBase + (Math.random() - .5) * .004,
        lng:    lngBase + (Math.random() - .5) * .005,
        speed:  STATUSES[statIdx] === 'En course' ? Math.floor(30 + Math.random() * 50) : 0,
        trips:  old ? old.trips + (Math.random() > .7 ? 1 : 0) : Math.floor(Math.random() * 200),
        phone:  `+216 ${Math.floor(20+Math.random()*60)} ${Math.floor(100+Math.random()*900)} ${Math.floor(100+Math.random()*900)}`,
        photo:  initials,
      };
    });

    this.taxis.set(next);

    // Mettre à jour le taxi sélectionné
    if (this.selected()) {
      const updated = next.find(t => t.id === this.selected()!.id);
      if (updated) this.selected.set(updated);
    }

    this.renderMarkers();
  }

  /* ─────────────────────────────────
     TIMERS
  ───────────────────────────────── */
  private startRefresh() {
    this.refreshTimer = setInterval(() => {
      this.generateFakeData();
      this.countdown.set(30);
    }, 30_000);
  }

  private startCountdown() {
    this.countdownTimer = setInterval(() => {
      this.countdown.update(c => c > 0 ? c - 1 : 0);
    }, 1000);
  }

  /* ─────────────────────────────────
     INTERACTIONS
  ───────────────────────────────── */
  selectTaxi(t: TaxiDriver) {
    this.selected.set(t);
    if (this.map) {
      this.map.flyTo([t.lat, t.lng], 15, { duration: 1.2 });
    }
    if (this.sidebarCollapsed()) this.sidebarCollapsed.set(false);
  }

  toggleSidebar() {
    this.sidebarCollapsed.update(v => !v);
  }

  statusClass(status: TaxiDriver['status']): string {
    return status === 'Disponible' ? 'available'
         : status === 'En course'  ? 'busy'
         : 'offline';
  }

  locateUser() {
    if (!navigator.geolocation) {
      this.locationMsg.set('Géolocalisation non supportée');
      this.locationStatus.set('err');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        this.userLat = pos.coords.latitude;
        this.userLng = pos.coords.longitude;
        this.locationMsg.set(`Localisé : ${this.userLat.toFixed(4)}, ${this.userLng.toFixed(4)}`);
        this.locationStatus.set('ok');

        if (this.userMarker) this.userMarker.remove();
        const icon = L.divIcon({
          className: '',
          iconSize: [16, 16],
          iconAnchor: [8, 8],
          html: `<div style="width:16px;height:16px;border-radius:50%;background:#60a5fa;border:3px solid #fff;box-shadow:0 0 0 4px rgba(96,165,250,.3)"></div>`,
        });
        this.userMarker = L.marker([this.userLat, this.userLng], { icon }).addTo(this.map);
        this.map.flyTo([this.userLat, this.userLng], 14);
        this.cdr.detectChanges();
      },
      () => {
        this.locationMsg.set("Accès à la localisation refusé.");
        this.locationStatus.set('err');
        this.cdr.detectChanges();
      }
    );
  }

  centerMap() {
    this.map?.flyTo(TUNIS_CENTER, 13, { duration: 1.2 });
  }
switchTile(): void {
  const next = this.currentTile() === 'osm' ? 'satellite' : 'osm';
  this.currentTile.set(next);
  this.map.removeLayer(this.tileLayer);
  this.tileLayer = L.tileLayer(
    this.tiles[next].url,
    { maxZoom: 19, attribution: this.tiles[next].attribution }
  ).addTo(this.map);
  // Remet les markers au dessus
  this.markers.forEach(m => m.addTo(this.map));
}
  zoomIn()  { this.map?.zoomIn(); }
  zoomOut() { this.map?.zoomOut(); }

  callTaxi(t: TaxiDriver) {
    window.open(`tel:${t.phone}`);
  }

  reserve() {
    alert(`✅ Course réservée !\nDépart : ${this.bookFrom || '—'}\nArrivée : ${this.bookTo || '—'}\nDate : ${this.bookDate} ${this.bookTime}`);
  }

  /* ─────────────────────────────────
     DISTANCE & ETA
  ───────────────────────────────── */
  distanceTo(t: TaxiDriver): string {
    if (!this.userLat) return 'N/A';
    const d = this.haversine(this.userLat, this.userLng, t.lat, t.lng);
    return d < 1 ? `${Math.round(d * 1000)} m` : `${d.toFixed(1)} km`;
  }

  etaTo(t: TaxiDriver): string {
    if (!this.userLat || t.status === 'Hors ligne') return 'N/A';
    const d = this.haversine(this.userLat, this.userLng, t.lat, t.lng);
    const min = Math.round((d / 30) * 60);
    return `~${min} min`;
  }

  private haversine(la1: number, lo1: number, la2: number, lo2: number): number {
    const R = 6371;
    const dLat = (la2 - la1) * Math.PI / 180;
    const dLon = (lo2 - lo1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 +
              Math.cos(la1*Math.PI/180) * Math.cos(la2*Math.PI/180) *
              Math.sin(dLon/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  }
}