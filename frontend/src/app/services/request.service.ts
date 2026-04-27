import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BookingForm {
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  pickupAddress: string;
  dropoffAddress: string;
  bookingDate: string;
  bookingTime: string;
  tripType: string;
  comment?: string;
}

export interface EventForm {
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  startTime: string;
  numberOfPersons: number;
  numberOfTaxis?: number;
  tripType: string;
  comment?: string;
}

export interface B2BForm {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  serviceType: string;
  dailyRides: string;
  frequency: string;
  schedule: string;
  usersCount: string;
  comment?: string;
}

@Injectable({ providedIn: 'root' })
export class RequestService {
  private api = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  createBooking(data: BookingForm): Observable<any> {
    return this.http.post(`${this.api}/bookings`, data);
  }

  createEvent(data: EventForm): Observable<any> {
    return this.http.post(`${this.api}/events`, data);
  }

  createB2B(data: B2BForm): Observable<any> {
    return this.http.post(`${this.api}/b2b`, data);
  }
}