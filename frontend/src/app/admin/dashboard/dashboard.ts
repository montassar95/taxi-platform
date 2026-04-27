import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService, AdminStats, AdminRide, AdminDriver } from '../services/admin.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard implements OnInit, OnDestroy {
  stats: AdminStats | null = null;
  rides: AdminRide[] = [];
  drivers: AdminDriver[] = [];
  loading = true;
  adminName = localStorage.getItem('adminName') || 'Admin';
  private refreshTimer: any;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadAll();
    this.refreshTimer = setInterval(() => this.loadAll(), 30000);
  }

  loadAll(): void {
    this.adminService.getStats().subscribe(s => this.stats = s);
    this.adminService.getRides().subscribe(r => {
      this.rides = r.slice(0, 10); // dernières 10
      this.loading = false;
    });
    this.adminService.getDrivers().subscribe(d => {
      this.drivers = d.filter(dr => dr.role === 'DRIVER');
    });
  }

  statusLabel(status: string): string {
    const map: Record<string, string> = {
      PENDING:     '⏳ En attente',
      ACCEPTED:    '✅ Acceptée',
      IN_PROGRESS: '🚖 En cours',
      DONE:        '🏁 Terminée',
      CANCELLED:   '❌ Annulée',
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

  logout(): void {
    this.adminService.logout();
    window.location.href = '/admin/login';
  }

  ngOnDestroy(): void {
    clearInterval(this.refreshTimer);
  }
}