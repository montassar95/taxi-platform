import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminService, AdminRide, AdminDriver } from '../services/admin.service';

@Component({
  selector: 'app-admin-rides',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './rides.html',
  styleUrls: ['./rides.scss']
})
export class Rides implements OnInit {

  rides: AdminRide[]   = [];
  drivers: AdminDriver[] = [];
  loading = true;
  showForm = false;
  saving = false;
  successMsg = '';
  errorMsg = '';

  // Formulaire nouvelle course
  form = {
    passengerName:  '',
    pickupAddress:  '',
    dropoffAddress: '',
    pickupLat:      0,
    pickupLng:      0,
    targetDriver:   'all' as 'all' | number,
  };

  // Filtre statut
  statusFilter = 'ALL';
  statuses = ['ALL', 'PENDING', 'ACCEPTED', 'IN_PROGRESS', 'DONE', 'CANCELLED'];

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.loading = true;
    this.adminService.getRides().subscribe(r => {
      this.rides   = r;
      this.loading = false;
    });
    this.adminService.getDrivers().subscribe(d => {
      this.drivers = d.filter(dr => dr.role === 'DRIVER');
    });
  }

  get filteredRides(): AdminRide[] {
    if (this.statusFilter === 'ALL') return this.rides;
    return this.rides.filter(r => r.status === this.statusFilter);
  }

  createRide(): void {
    if (!this.form.passengerName || !this.form.pickupAddress || !this.form.dropoffAddress) {
      this.errorMsg = 'Veuillez remplir tous les champs obligatoires.';
      return;
    }

    this.saving   = true;
    this.errorMsg = '';
    this.successMsg = '';

    this.adminService.createAndBroadcast({
      passengerName:  this.form.passengerName,
      pickupAddress:  this.form.pickupAddress,
      dropoffAddress: this.form.dropoffAddress,
      pickupLat:      this.form.pickupLat || 36.8189,
      pickupLng:      this.form.pickupLng || 10.1658,
    }).subscribe({
      next: (ride) => {
        // Si un chauffeur spécifique est sélectionné
        if (this.form.targetDriver !== 'all') {
          this.adminService.assignToDriver(
            ride.id,
            this.form.targetDriver as number
          ).subscribe();
        }
        this.saving = false;
        this.successMsg = `✅ Course #${ride.id} créée et distribuée !`;
        this.showForm = false;
        this.resetForm();
        this.loadAll();
      },
      error: () => {
        this.saving   = false;
        this.errorMsg = 'Erreur lors de la création.';
      }
    });
  }

  resetForm(): void {
    this.form = {
      passengerName:  '',
      pickupAddress:  '',
      dropoffAddress: '',
      pickupLat:      0,
      pickupLng:      0,
      targetDriver:   'all',
    };
  }

  statusLabel(status: string): string {
    const map: Record<string, string> = {
      PENDING:     'En attente',
      ACCEPTED:    'Acceptée',
      IN_PROGRESS: 'En cours',
      DONE:        'Terminée',
      CANCELLED:   'Annulée',
    };
    return map[status] ?? status;
  }

  statusClass(status: string): string {
    const map: Record<string, string> = {
      PENDING:     'pending',
      ACCEPTED:    'accepted',
      IN_PROGRESS: 'progress',
      DONE:        'done',
      CANCELLED:   'cancelled',
    };
    return map[status] ?? '';
  }

  adminName = localStorage.getItem('adminName') || 'Admin';

  logout(): void {
    localStorage.clear();
    window.location.href = '/admin/login';
  }

  countByStatus(status: string): number {
  return this.rides.filter(r => r.status === status).length;
}
}