import {
  Component, OnInit, OnDestroy,
  Input, OnChanges, SimpleChanges,
  ElementRef, ViewChild, AfterViewInit
} from '@angular/core';
import * as L from 'leaflet';
import { GpsPosition } from 'src/app/core/services/gps';
 

const iconDefault = L.icon({
  iconUrl: 'assets/marker-icon.png',
  shadowUrl: 'assets/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = iconDefault;

@Component({
  selector: 'app-map',
  standalone: true,
  template: `
    <div #mapContainer
      style="width:100%; height:350px; border-radius:12px; background:#e8e8e8;">
    </div>
  `
})
export class MapComponent implements AfterViewInit, OnDestroy, OnChanges {
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef;
  @Input() position: GpsPosition | null = null;
  @Input() pickupLat: number | null = null;
  @Input() pickupLng: number | null = null;

  private map!: L.Map;
  private driverMarker!: L.Marker;
  private pickupMarker!: L.Marker;
  private mapReady = false;

  ngAfterViewInit(): void {
    // Attend que le DOM soit stable
    setTimeout(() => this.initMap(), 300);
  }

  private initMap(): void {
    if (this.mapReady) return;

    const center: L.LatLngExpression = this.position
      ? [this.position.lat, this.position.lng]
      : [36.8189, 10.1658]; // Tunis par défaut

    this.map = L.map(this.mapContainer.nativeElement, {
      center,
      zoom: 14,
      zoomControl: true,
    });

    // Tiles OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19,
    }).addTo(this.map);

    // Marker chauffeur
    this.driverMarker = L.marker(center)
      .addTo(this.map)
      .bindPopup('🚖 Vous êtes ici')
      .openPopup();

    this.mapReady = true;

    // Force recalcul taille carte
    setTimeout(() => this.map.invalidateSize(), 200);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.mapReady) return;

    // Update position chauffeur
    if (changes['position'] && this.position) {
      const latlng: L.LatLngExpression = [this.position.lat, this.position.lng];
      this.driverMarker.setLatLng(latlng);
      this.map.panTo(latlng); // panTo = plus fluide que setView
    }

    // Update marker pickup
    if (changes['pickupLat'] && this.pickupLat && this.pickupLng) {
      const pickupLatLng: L.LatLngExpression = [this.pickupLat, this.pickupLng];
      if (this.pickupMarker) {
        this.pickupMarker.setLatLng(pickupLatLng);
      } else {
        this.pickupMarker = L.marker(pickupLatLng)
          .addTo(this.map)
          .bindPopup('📍 Point de départ');
      }
    }
  }

  ngOnDestroy(): void {
    this.map?.remove();
    this.mapReady = false;
  }
}