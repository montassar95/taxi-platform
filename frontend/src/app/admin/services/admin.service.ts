import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AdminStats {
  totalRides: number;
  pendingRides: number;
  acceptedRides: number;
  inProgressRides: number;
  doneRides: number;
  cancelledRides: number;
  totalDrivers: number;
  availableDrivers: number;
}

export interface AdminRide {
  id: number;
  passengerName: string;
  pickupAddress: string;
  dropoffAddress: string;
  pickupLat: number;
  pickupLng: number;
  status: string;
  rideDateTime: string;
  spontaneous: boolean;
  driver?: { id: number; name: string; };
}

export interface AdminDriver {
  id: number;
  name: string;
  username: string;
  available: boolean;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private api = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  private get headers() {
    return {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    };
  }

  // Auth
  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.api}/auth/login`, { username, password });
  }

  // Stats
  getStats(): Observable<AdminStats> {
    return this.http.get<AdminStats>(`${this.api}/admin/stats`, this.headers);
  }

  // Drivers
  getDrivers(): Observable<AdminDriver[]> {
    return this.http.get<AdminDriver[]>(`${this.api}/admin/drivers`, this.headers);
  }

  // Rides
  getRides(): Observable<AdminRide[]> {
    return this.http.get<AdminRide[]>(`${this.api}/admin/rides`, this.headers);
  }

  // Créer + broadcaster
  createAndBroadcast(data: {
    passengerName: string;
    pickupAddress: string;
    dropoffAddress: string;
    pickupLat: number;
    pickupLng: number;
  }): Observable<AdminRide> {
    return this.http.post<AdminRide>(
      `${this.api}/admin/rides/create`, data, this.headers
    );
  }

  // Assigner à un chauffeur
  assignToDriver(rideId: number, driverId: number): Observable<AdminRide> {
    return this.http.post<AdminRide>(
      `${this.api}/admin/rides/${rideId}/assign/${driverId}`,
      {}, this.headers
    );
  }

  isAdmin(): boolean {
    return localStorage.getItem('role') === 'ADMIN';
  }

  logout(): void {
    localStorage.clear();
  }
}