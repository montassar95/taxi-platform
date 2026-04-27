import { Component } from '@angular/core';
import { AppDownloadComponent } from '../components/app-download/app-download';
import { FeaturesComponent } from '../components/features/features';
import { FooterComponent } from '../components/footer/footer';
import { HeroComponent } from '../components/hero/hero';
import { HowItWorksComponent } from '../components/how-it-works/how-it-works';
import { NavbarComponent } from '../components/navbar/navbar';
import { PricingComponent } from '../components/pricing/pricing';
import { ServicesComponent } from '../components/services/services';
import { TestimonialsComponent } from '../components/testimonials/testimonials';
import { PartnersComponent } from '../partners/partners';
import { TaxiMapComponent } from '../taxi-map/taxi-map';
import { BookingFormsComponent } from '../components/booking-forms/booking-forms';
 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent, HeroComponent, ServicesComponent, BookingFormsComponent,
    HowItWorksComponent, FeaturesComponent, PartnersComponent,
    PricingComponent, TestimonialsComponent,
    AppDownloadComponent, FooterComponent
  ],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-services />
      <app-booking-forms />
      <app-how-it-works />
      <app-features />
      <app-partners />
      <app-pricing />
      <app-testimonials />
    
      <app-download />
    </main>
    <app-footer />
  `,
    
})
export class HomeComponent {}
// <app-taxi-map />