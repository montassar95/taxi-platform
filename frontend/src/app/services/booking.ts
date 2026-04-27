import { Injectable, signal } from '@angular/core';

export interface Booking {
  pickup: string;
  dropoff: string;
  date: string;
  vehicleType: string;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  booking = signal<Booking>({
    pickup: '',
    dropoff: '',
    date: '',
    vehicleType: 'standard',
  });

  updateBooking(partial: Partial<Booking>) {
    this.booking.update(b => ({ ...b, ...partial }));
  }

  submit() {
    console.log('Booking submitted:', this.booking());
    // Appel API ici
  }
}