import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RequestService, BookingForm, EventForm, B2BForm } from '../../services/request.service';

type FormType = 'booking' | 'event' | 'b2b';

@Component({
  selector: 'app-booking-forms',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-forms.html',
  styleUrls: ['./booking-forms.scss']
})
export class BookingFormsComponent {
  private requestService = inject(RequestService);

  activeForm = signal<FormType>('booking');
  loading    = signal(false);
  success    = signal(false);
  error      = signal('');

  // ── Booking form ──
  booking: BookingForm = {
    firstName: '', lastName: '', phone: '', email: '',
    pickupAddress: '', dropoffAddress: '',
    bookingDate: '', bookingTime: '',
    tripType: 'ALLER_SIMPLE', comment: ''
  };

  // ── Event form ──
  event: EventForm = {
    firstName: '', lastName: '', phone: '', email: '',
    eventType: 'MARIAGE', eventDate: '', startTime: '',
    numberOfPersons: 0, numberOfTaxis: undefined,
    tripType: 'ALLER_SIMPLE', comment: ''
  };

  // ── B2B form ──
  b2b: B2BForm = {
    companyName: '', contactName: '', phone: '',
    email: '', address: '', city: '',
    serviceType: 'EMPLOYES',
    dailyRides: '1_5', frequency: 'QUOTIDIEN',
    schedule: 'JOURNEE', usersCount: '1_5', comment: ''
  };

  tabs = [
    { key: 'booking' as FormType, icon: '🚕', label: 'Course simple' },
    { key: 'event'   as FormType, icon: '🎉', label: 'Événement' },
    { key: 'b2b'     as FormType, icon: '🏢', label: 'Entreprise' },
  ];

  submit(): void {
    this.loading.set(true);
    this.error.set('');
    this.success.set(false);

    let request$;
    const form = this.activeForm();

    if (form === 'booking') {
      if (!this.booking.firstName || !this.booking.phone ||
          !this.booking.pickupAddress || !this.booking.dropoffAddress ||
          !this.booking.bookingDate || !this.booking.bookingTime) {
        this.error.set('Veuillez remplir tous les champs obligatoires.');
        this.loading.set(false);
        return;
      }
      request$ = this.requestService.createBooking(this.booking);

    } else if (form === 'event') {
      if (!this.event.firstName || !this.event.phone ||
          !this.event.eventDate || !this.event.numberOfPersons) {
        this.error.set('Veuillez remplir tous les champs obligatoires.');
        this.loading.set(false);
        return;
      }
      request$ = this.requestService.createEvent(this.event);

    } else {
      if (!this.b2b.companyName || !this.b2b.contactName ||
          !this.b2b.phone || !this.b2b.email) {
        this.error.set('Veuillez remplir tous les champs obligatoires.');
        this.loading.set(false);
        return;
      }
      request$ = this.requestService.createB2B(this.b2b);
    }

    request$.subscribe({
      next: () => {
        this.loading.set(false);
        this.success.set(true);
        this.resetForm();
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Erreur lors de l\'envoi. Réessayez.');
      }
    });
  }

  private resetForm(): void {
    const form = this.activeForm();
    if (form === 'booking') {
      this.booking = {
        firstName: '', lastName: '', phone: '', email: '',
        pickupAddress: '', dropoffAddress: '',
        bookingDate: '', bookingTime: '',
        tripType: 'ALLER_SIMPLE', comment: ''
      };
    } else if (form === 'event') {
      this.event = {
        firstName: '', lastName: '', phone: '', email: '',
        eventType: 'MARIAGE', eventDate: '', startTime: '',
        numberOfPersons: 0, numberOfTaxis: undefined,
        tripType: 'ALLER_SIMPLE', comment: ''
      };
    } else {
      this.b2b = {
        companyName: '', contactName: '', phone: '',
        email: '', address: '', city: '',
        serviceType: 'EMPLOYES',
        dailyRides: '1_5', frequency: 'QUOTIDIEN',
        schedule: 'JOURNEE', usersCount: '1_5', comment: ''
      };
    }
  }





  eventTypes = [
  { value: 'MARIAGE',   icon: '💍', label: 'Mariage'   },
  { value: 'SEMINAIRE', icon: '🎓', label: 'Séminaire' },
  { value: 'GROUPE',    icon: '👥', label: 'Groupe'    },
  { value: 'AUTRE',     icon: '🎊', label: 'Autre'     },
];

serviceTypes = [
  { value: 'EMPLOYES', icon: '👔', label: 'Transport employés'  },
  { value: 'CLIENTS',  icon: '🤝', label: 'Transport clients'   },
  { value: 'LIVRAISON',icon: '📦', label: 'Livraison'           },
  { value: 'NAVETTE',  icon: '🚌', label: 'Navette quotidienne' },
];

dailyRidesOptions = [
  { value: '1_5',      label: '1 – 5'  },
  { value: '5_10',     label: '5 – 10' },
  { value: '10_PLUS',  label: '10+'    },
];

frequencies = [
  { value: 'QUOTIDIEN',    label: 'Quotidien'    },
  { value: 'HEBDOMADAIRE', label: 'Hebdomadaire' },
  { value: 'OCCASIONNEL',  label: 'Occasionnel'  },
];

schedules = [
  { value: 'MATIN',   label: '🌅 Matin'   },
  { value: 'JOURNEE', label: '☀️ Journée' },
  { value: 'NUIT',    label: '🌙 Nuit'    },
];

usersCountOptions = [
  { value: '1_5',   label: '1 – 5'   },
  { value: '5_20',  label: '5 – 20'  },
  { value: '20_PLUS', label: '20+'   },
];
}