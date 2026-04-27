import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonItem, IonLabel, IonInput, IonButton,
  IonButtons, IonIcon, IonSpinner, IonDatetime,
  IonDatetimeButton, IonModal
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowBackOutline, saveOutline, locationOutline } from 'ionicons/icons';
import { AuthService } from 'src/app/core/services/auth';
import { GpsService } from 'src/app/core/services/gps';
import { RideService } from 'src/app/core/services/ride';
 

@Component({
  selector: 'app-spontaneous',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterLink,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonItem, IonLabel, IonInput, IonButton,
    IonButtons, IonIcon, IonSpinner, IonDatetime,
    IonDatetimeButton, IonModal
  ],
  templateUrl: './spontaneous.page.html',
  styleUrls: ['./spontaneous.page.scss']
})
export class SpontaneousPage {
  passengerName = '';
  pickupAddress = '';
  dropoffAddress = '';
  rideDateTime = new Date().toISOString(); // ← date/heure système par défaut
  loading = false;
  errorMsg = '';
  successMsg = '';

  constructor(
    private rideService: RideService,
    private authService: AuthService,
    private gpsService: GpsService,
    private router: Router
  ) {
    addIcons({ arrowBackOutline, saveOutline, locationOutline });
  }

  // Rempli adresse départ avec position GPS actuelle
  async fillCurrentPosition(): Promise<void> {
    const pos = await this.gpsService.getCurrentPosition();
    if (pos) {
      this.pickupAddress = `Lat: ${pos.lat.toFixed(5)}, Lng: ${pos.lng.toFixed(5)}`;
    }
  }

  saveSpontaneousRide(): void {
    if (!this.passengerName || !this.pickupAddress || !this.dropoffAddress) {
      this.errorMsg = 'Veuillez remplir tous les champs.';
      return;
    }

    this.loading = true;
    this.errorMsg = '';
    this.successMsg = '';

    const driverId = this.authService.getDriverId() || '';

    this.rideService.createSpontaneousRide({
      driverId,
      passengerName: this.passengerName,
      pickupAddress: this.pickupAddress,
      dropoffAddress: this.dropoffAddress,
      rideDateTime: this.rideDateTime
    }).subscribe({
      next: () => {
        this.loading = false;
        this.successMsg = '✅ Course sauvegardée !';
        setTimeout(() => this.router.navigate(['/history']), 1500);
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = 'Erreur lors de la sauvegarde.';
        console.error(err);
      }
    });
  }
}