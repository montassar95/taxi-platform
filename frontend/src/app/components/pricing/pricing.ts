import { Component, computed, inject } from '@angular/core';
 
import { NgFor, NgClass, NgIf } from '@angular/common';
import { TranslationService } from '../../i18n/translation.service';
@Component({
  selector: 'app-pricing',
  standalone: true,
 imports: [NgFor, NgIf, NgClass],
  template: `
    <section id="pricing" class="section">
      <div class="container">

        <div class="section-header">
          <span class="badge">{{ t()('pricing.eyebrow') }}</span>
          <h2>{{ t()('pricing.title') }}</h2>
        </div>

        <div class="plans">
          <div class="plan"
               [ngClass]="{ featured: plan.featured }"
               *ngFor="let plan of plans()">

            <div class="plan-badge" *ngIf="plan.featured">
              {{ t()('pricing.popular') }}
            </div>

            <div class="car-img">
              <img [src]="plan.image" [alt]="plan.name" />
            </div>

            <h3>{{ plan.name }}</h3>

            <div class="price">
              <span class="currency">DT</span>
              <span class="amount">{{ plan.basePrice }}</span>
              <span class="unit">{{ t()('pricing.perKm') }}</span>
            </div>

            <ul>
              <li *ngFor="let f of plan.features">✓ {{ f }}</li>
            </ul>

            <button [class]="plan.featured ? 'btn-primary' : 'btn-outline'">
              {{ t()('pricing.choosePlan') }}
            </button>

          </div>
        </div>

      </div>
    </section>
  `,
  styles: [`
    .section { padding: 5rem 1.5rem; background: #f9f9f9; }
    .container { max-width: 1100px; margin: 0 auto; }
    .section-header { text-align: center; margin-bottom: 3rem; }
    .badge {
      display: inline-block; background: #fff3e0; color: #f5a623;
      padding: .35rem 1rem; border-radius: 20px; font-weight: 600; font-size: .85rem; margin-bottom: 1rem;
    }
    h2 { font-size: 2.2rem; font-weight: 800; color: #1a1a2e; }
    .plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
    .plan {
      background: #fff; border-radius: 20px; padding: 2.5rem 2rem;
      position: relative; box-shadow: 0 4px 20px rgba(0,0,0,.06);
      transition: transform .2s; border: 2px solid transparent;
    }
    .plan:hover { transform: translateY(-6px); }
    .plan.featured { border-color: #f5a623; }
    .plan-badge {
      position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
      background: #f5a623; color: #fff; padding: .3rem 1.25rem;
      border-radius: 20px; font-weight: 700; font-size: .85rem;
    }
    .plan-icon { font-size: 2.5rem; margin-bottom: 1rem; }
    h3 { font-size: 1.3rem; font-weight: 700; color: #1a1a2e; margin-bottom: 1rem; }
    .price { margin-bottom: 1.5rem; }
    .currency { font-size: 1.2rem; color: #f5a623; font-weight: 700; vertical-align: top; margin-top: .5rem; display: inline-block; }
    .amount { font-size: 3rem; font-weight: 800; color: #1a1a2e; line-height: 1; }
    .unit { color: #999; }
    ul { list-style: none; padding: 0; margin-bottom: 2rem; display: flex; flex-direction: column; gap: .75rem; }
    li { color: #555; }
    .btn-primary {
      width: 100%; padding: .9rem; background: #f5a623; color: #fff;
      border: none; border-radius: 10px; font-size: 1rem; font-weight: 700; cursor: pointer;
    }
    .btn-outline {
      width: 100%; padding: .9rem; border: 2px solid #f5a623; color: #f5a623;
      background: none; border-radius: 10px; font-size: 1rem; font-weight: 700; cursor: pointer;
    }
       .car-img { text-align: center; margin-bottom: 1rem; }
       .car-img img { max-height: 100px; object-fit: contain; }
  `],
})
export class PricingComponent {
  private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;

  plans = computed(() => [
    {
      icon: '🚗',
      basePrice: 0.8,
      featured: false,
      image: 'images/taxi-1-1.png',
      name: this.t()('pricing.p1.name'),
      features: [
        this.t()('pricing.p1.f1'),
        this.t()('pricing.p1.f2'),
        this.t()('pricing.p1.f3'),
        this.t()('pricing.p1.f4'),
      ],
    },
    {
      icon: '⭐',
      basePrice: 1.5,
      featured: true,
      image: 'images/taxi-1-2.png',
      name: this.t()('pricing.p2.name'),
      features: [
        this.t()('pricing.p2.f1'),
        this.t()('pricing.p2.f2'),
        this.t()('pricing.p2.f3'),
        this.t()('pricing.p2.f4'),
      ],
    },
    {
      icon: '🚐',
      basePrice: 2.2,
      featured: false,
      image: 'images/taxi-1-7.png',
      name: this.t()('pricing.p3.name'),
      features: [
        this.t()('pricing.p3.f1'),
        this.t()('pricing.p3.f2'),
        this.t()('pricing.p3.f3'),
      ],
    },
  ]);
}