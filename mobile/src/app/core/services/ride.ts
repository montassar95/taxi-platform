import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ride } from '../../models/ride.model';

@Injectable({ providedIn: 'root' })
export class RideService {
  private apiUrl = 'http://10.0.2.2:8080/api';

  constructor(private http: HttpClient) {}

  // Confirmer acceptation via REST (backup WebSocket)
  acceptRide(rideId: string, driverId: string): Observable<Ride> {
    return this.http.post<Ride>(`${this.apiUrl}/rides/${rideId}/accept`, { driverId });
  }

  // Historique des courses
  getRideHistory(driverId: string): Observable<Ride[]> {
    return this.http.get<Ride[]>(`${this.apiUrl}/rides/driver/${driverId}/history`);
  }

  createSpontaneousRide(data: {
  driverId: string;
  passengerName: string;
  pickupAddress: string;
  dropoffAddress: string;
  rideDateTime: string;
}): Observable<Ride> {
  return this.http.post<Ride>(`${this.apiUrl}/rides/spontaneous`, data);
}
}