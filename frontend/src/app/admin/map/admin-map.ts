import {
  Component, OnInit, OnDestroy,
  signal, computed, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService, AdminDriver } from '../services/admin.service';
import * as L from 'leaflet';

interface LiveDriver {
  id: number;
  name: string;
  available: boolean;
  lat: number;
  lng: number;
  speed: number;
  plate: string;
}

const TUNIS: [number, number] = [36.8065, 10.1815];

@Component({
  selector: 'app-admin-map',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-map.html',
  styleUrls: ['./admin-map.scss']
})
export class AdminMapComponent implements OnInit, OnDestroy {

  drivers   = signal<LiveDriver[]>([]);
  selected  = signal<LiveDriver | null>(null);
  countdown = signal(30);
  adminName = localStorage.getItem('adminName') || 'Admin';

  private map!: L.Map;
  // ✅ Après — nom différent + type explicite
private markerMap: globalThis.Map<number, L.Marker> = new globalThis.Map();
  private refreshTimer: any;
  private countdownTimer: any;

  availableCount  = computed(() => this.drivers().filter(d => d.available).length);
  busyCount       = computed(() => this.drivers().filter(d => !d.available).length);

  constructor(
    private adminService: AdminService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initMap();
    this.loadDrivers();
    this.startTimers();
  }

  ngOnDestroy(): void {
    clearInterval(this.refreshTimer);
    clearInterval(this.countdownTimer);
    this.map?.remove();
  }


  // Ajoute après adminName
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

 private initMap(): void {
  setTimeout(() => {
    this.map = L.map('admin-map', {
      center: TUNIS, zoom: 13,
      zoomControl: false, attributionControl: false,
    });

    this.tileLayer = L.tileLayer(
      this.tiles.osm.url,
      { maxZoom: 19, attribution: this.tiles.osm.attribution }
    ).addTo(this.map);

    L.control.attribution({
      prefix: '© OpenStreetMap contributors'
    }).addTo(this.map);

  }, 100);
}

  private loadDrivers(): void {
    this.adminService.getDrivers().subscribe(drivers => {
      const live: LiveDriver[] = drivers
        .filter(d => d.role === 'DRIVER')
        .map(d => ({
          id:        d.id,
          name:      d.name,
          available: d.available,
          // Positions fake autour de Tunis
          lat:   TUNIS[0] + (Math.random() - .5) * .08,
          lng:   TUNIS[1] + (Math.random() - .5) * .1,
          speed: d.available ? 0 : Math.floor(30 + Math.random() * 50),
          plate: `TN ${String(Math.floor(Math.random()*99)).padStart(2,'0')}-${String(Math.floor(Math.random()*9999)).padStart(4,'0')}`,
        }));
      this.drivers.set(live);
      this.renderMarkers();
      this.cdr.detectChanges();
    });
  }

  private updatePositions(): void {
    this.drivers.update(list =>
      list.map(d => ({
        ...d,
        lat:   d.lat + (Math.random() - .5) * .003,
        lng:   d.lng + (Math.random() - .5) * .004,
        speed: d.available ? 0 : Math.floor(20 + Math.random() * 60),
      }))
    );
    this.renderMarkers();

    if (this.selected()) {
      const updated = this.drivers().find(d => d.id === this.selected()!.id);
      if (updated) this.selected.set(updated);
    }
    this.cdr.detectChanges();
  }

  private driverIcon(d: LiveDriver): L.DivIcon {
    const color = d.available ? '#4ade80' : '#f5a623';
    const pulse = d.available
      ? `<div style="position:absolute;top:-5px;left:-5px;width:54px;height:54px;
           border-radius:50%;background:${color};opacity:.2;
           animation:rpl 2s linear infinite"></div>` : '';

    return L.divIcon({
      className: '',
      iconSize: [44, 52],
      iconAnchor: [22, 52],
      html: `
        <style>@keyframes rpl{0%{transform:scale(.6);opacity:.4}100%{transform:scale(1.5);opacity:0}}</style>
        <div style="position:relative;width:44px;height:52px;cursor:pointer">
          ${pulse}
          <div style="position:absolute;top:0;left:0;width:44px;height:44px;
            background:#0d1120;border:2.5px solid ${color};
            border-radius:50% 50% 50% 0;transform:rotate(-45deg);
            box-shadow:0 4px 16px rgba(0,0,0,.5)">
          </div>
          <div style="position:absolute;top:7px;left:7px;width:30px;height:30px;
            border-radius:50%;display:flex;align-items:center;justify-content:center;
            font-size:.75rem;font-weight:800;color:${color};background:${color}22">
            ${d.name.split(' ').map(n => n[0]).join('').slice(0,2)}
          </div>
        </div>
      `,
    });
  }

 private renderMarkers(): void {
  if (!this.map) return;
  this.drivers().forEach(d => {
    if (this.markerMap.has(d.id)) {
      this.markerMap.get(d.id)!.setLatLng([d.lat, d.lng]);
      this.markerMap.get(d.id)!.setIcon(this.driverIcon(d));
    } else {
      const m = L.marker([d.lat, d.lng], { icon: this.driverIcon(d) })
        .addTo(this.map)
        .on('click', () => {
          this.selected.set(d);
          this.cdr.detectChanges();
        });
      this.markerMap.set(d.id, m);
    }
  });
}

  private startTimers(): void {
    this.refreshTimer = setInterval(() => {
      this.updatePositions();
      this.countdown.set(30);
    }, 30_000);

    this.countdownTimer = setInterval(() => {
      this.countdown.update(c => c > 0 ? c - 1 : 0);
    }, 1000);
  }

  selectDriver(d: LiveDriver): void {
    this.selected.set(d);
    this.map?.flyTo([d.lat, d.lng], 15, { duration: 1.2 });
  }

  centerMap(): void {
    this.map?.flyTo(TUNIS, 13, { duration: 1.2 });
  }
switchTile(): void {
  const next = this.currentTile() === 'osm' ? 'satellite' : 'osm';
  this.currentTile.set(next);
  this.map.removeLayer(this.tileLayer);
  this.tileLayer = L.tileLayer(
    this.tiles[next].url,
    { maxZoom: 19, attribution: this.tiles[next].attribution }
  ).addTo(this.map);
  // Remet les markers au dessus du nouveau tile
  this.markerMap.forEach(m => m.addTo(this.map));
}
  zoomIn()  { this.map?.zoomIn();  }
  zoomOut() { this.map?.zoomOut(); }

  logout(): void {
    localStorage.clear();
    window.location.href = '/admin/login';
  }
}