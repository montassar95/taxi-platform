import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonButton, IonCard, IonCardContent, IonCardHeader,
  IonCardTitle, IonIcon, IonChip, IonLabel, IonSpinner,
  IonBadge, IonButtons, IonRouterLink
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  locationOutline, stopCircleOutline, carOutline,
  checkmarkCircleOutline, wifiOutline, closeCircleOutline,
  timeOutline, addCircleOutline, listOutline
} from 'ionicons/icons';
import { Ride } from '../../models/ride.model';
 import { SoundService } from 'src/app/core/services/sound.service';
import { MapComponent } from 'src/app/shared/map/map.component';
import { AuthService } from 'src/app/core/services/auth';
import { GpsPosition, GpsState, GpsService } from 'src/app/core/services/gps';
import { RideService } from 'src/app/core/services/ride';
import { WsStatus, WebsocketService } from 'src/app/core/services/websocket';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MapComponent,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonButton, IonCard, IonCardContent, IonCardHeader,
    IonCardTitle, IonIcon, IonChip, IonLabel, IonSpinner,
    IonBadge, IonButtons, IonRouterLink
  ],
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss']
})
export class DashboardPage implements OnInit, OnDestroy {
  currentPosition: GpsPosition | null = null;
  gpsState: GpsState = 'idle';
  wsStatus: WsStatus = 'DISCONNECTED';
  pendingRides: Ride[] = [];   // ← liste au lieu d'une seule course
  driverName = '';
  driverId = '';

  private subs: Subscription[] = [];

  constructor(
    private gpsService: GpsService,
    private wsService: WebsocketService,
    private rideService: RideService,
    private authService: AuthService,
    private soundService: SoundService
  ) {
    addIcons({
      locationOutline, stopCircleOutline, carOutline,
      checkmarkCircleOutline, wifiOutline, closeCircleOutline,
      timeOutline, addCircleOutline, listOutline
    });
  }

  ngOnInit(): void {
    this.driverName = localStorage.getItem('driverName') || 'Chauffeur';
    this.driverId = this.authService.getDriverId() || '';

    // Écoute GPS
    this.subs.push(
      this.gpsService.position$.subscribe(pos => {
        this.currentPosition = pos;
        if (pos && this.wsService.isConnected()) {
          this.wsService.sendPosition(this.driverId, pos.lat, pos.lng);
        }
      })
    );

    // Écoute état GPS
    this.subs.push(
      this.gpsService.state$.subscribe(state => {
        this.gpsState = state;
      })
    );

    // Écoute statut WebSocket
    this.subs.push(
      this.wsService.status$.subscribe(status => {
        this.wsStatus = status;
      })
    );

    // Écoute nouvelles courses → ajoute à la liste + sonnerie
    this.subs.push(
      this.wsService.ride$.subscribe(ride => {
        if (ride) {
          // Évite les doublons
          const exists = this.pendingRides.find(r => r.id === ride.id);
          if (!exists) {
            this.pendingRides = [...this.pendingRides, ride];
            this.soundService.playRideAlert(); // 🔔 SONNERIE !
          }
        }
      })
    );

    // Écoute courses prises par autres chauffeurs → retire de la liste
    this.subs.push(
      this.wsService.rideTaken$.subscribe(rideId => {
        if (rideId) {
          this.pendingRides = this.pendingRides.filter(
            r => r.id !== rideId
          );
        }
      })
    );

    // Connexion WebSocket
    this.wsService.connect(this.driverId);
  }

  async toggleTracking(): Promise<void> {
    if (this.gpsState === 'active') {
      await this.gpsService.stopTracking();
    } else {
      await this.gpsService.startTracking();
    }
  }

  acceptRide(ride: Ride): void {
    this.wsService.acceptRide(this.driverId, ride.id);
    this.rideService.acceptRide(ride.id, this.driverId).subscribe({
      next: () => {
        this.soundService.playAcceptSound(); // ✅ Son acceptation
        // Retire toutes les autres courses en attente
        this.pendingRides = [];
      },
      error: (err) => {
        console.error('Erreur acceptation:', err);
        // Course déjà prise → retire de la liste
        this.pendingRides = this.pendingRides.filter(r => r.id !== ride.id);
      }
    });
  }

  rejectRide(ride: Ride): void {
    this.pendingRides = this.pendingRides.filter(r => r.id !== ride.id);
  }

  logout(): void {
    this.gpsService.stopTracking();
    this.wsService.disconnect();
    this.authService.logout();
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }
}