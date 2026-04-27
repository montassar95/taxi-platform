import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonCard, IonCardContent, IonCardHeader, IonCardTitle,
  IonIcon, IonButton, IonButtons, IonBadge, IonSpinner
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline, checkmarkCircleOutline,
  closeCircleOutline, carOutline, timeOutline, alertCircleOutline
} from 'ionicons/icons';
 
import { Ride } from 'src/app/models/ride.model';
import { AuthService } from 'src/app/core/services/auth';
import { RideService } from 'src/app/core/services/ride';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonCard, IonCardContent, IonCardHeader, IonCardTitle,
    IonIcon, IonButton, IonButtons, IonBadge, IonSpinner
  ],
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss']
})
export class HistoryPage implements OnInit {
  rides: Ride[] = [];
  loading = true;
  driverId = '';

  constructor(
    private rideService: RideService,
    private authService: AuthService
  ) {
    addIcons({
      arrowBackOutline, checkmarkCircleOutline,
      closeCircleOutline, carOutline, timeOutline, alertCircleOutline
    });
  }

  ngOnInit(): void {
    this.driverId = this.authService.getDriverId() || '';
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading = true;
    this.rideService.getRideHistory(this.driverId).subscribe({
      next: (rides) => {
        this.rides = rides;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur historique:', err);
        this.loading = false;
      }
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'DONE': return 'success';
      case 'CANCELLED': return 'danger';
      case 'ACCEPTED': return 'warning';
      case 'IN_PROGRESS': return 'primary';
      case 'SPONTANEOUS': return 'tertiary';
      default: return 'medium';
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case 'DONE': return '✅ Terminée';
      case 'CANCELLED': return '❌ Annulée';
      case 'ACCEPTED': return '🤝 Acceptée';
      case 'IN_PROGRESS': return '🚖 En cours';
      case 'SPONTANEOUS': return '⭐ Spontanée';
      default: return status;
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'DONE': return 'checkmark-circle-outline';
      case 'CANCELLED': return 'close-circle-outline';
      case 'IN_PROGRESS': return 'car-outline';
      default: return 'time-outline';
    }
  }
}