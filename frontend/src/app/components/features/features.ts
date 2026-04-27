import { Component, computed, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { TranslationService } from '../../i18n/translation.service';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [NgFor],
  template: `
  <section id="features" class="section">
      <div class="container">

        <!-- Gauche -->
        <div class="left">
          <span class="badge">{{ t()('feat.eyebrow') }}</span>
          <h2>{{ t()('feat.title') }}</h2>

          <ul class="feature-list">
            <li *ngFor="let f of features()">
              <div class="check">✓</div>
              <div>
                <strong>{{ f.title }}</strong>
                <p>{{ f.description }}</p>
              </div>
            </li>
          </ul>

          <div class="emergency">
            <img src="images/emargency-call-1-1.png" alt="Urgence" />
            <div>
              <span>{{ t()('feat.emergency') }}</span>
              <strong>+216 71 000 000</strong>
            </div>
          </div>
        </div>

        <!-- Droite -->
        <div class="right">
          <div class="img-stack">
            <img class="img-main"      src="images/taxiii.png"    alt="Pourquoi nous" />
            <img class="img-secondary" src="images/about-1-1.jpg" alt="À propos" />
          </div>
          <div class="stat-grid">
            <div class="stat" *ngFor="let s of stats()">
              <span class="stat-number">{{ s.value }}</span>
              <span class="stat-label">{{ s.label }}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
`,
styles: [`
  .section { padding: 5rem 1.5rem; background: #fff; }
  .container {
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;
  }
  .badge {
    display: inline-block; background: #fff3e0; color: #f5a623;
    padding: .35rem 1rem; border-radius: 20px; font-weight: 600; font-size: .85rem; margin-bottom: 1rem;
  }
  h2 { font-size: 2rem; font-weight: 800; color: #1a1a2e; margin-bottom: 2rem; }
  .feature-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 1.25rem; margin-bottom: 2rem; }
  .feature-list li { display: flex; gap: 1rem; align-items: flex-start; }
  .check {
    width: 28px; height: 28px; background: #f5a623; border-radius: 50%;
    color: #fff; font-weight: 700; font-size: .9rem;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  strong { color: #1a1a2e; font-size: 1rem; display: block; margin-bottom: .25rem; }
  p { color: #666; font-size: .9rem; margin: 0; }
  .emergency {
    display: flex; align-items: center; gap: 1rem;
    background: #fff3e0; border-radius: 12px; padding: 1rem 1.5rem;
    border-left: 4px solid #f5a623;
  }
  .emergency img { width: 48px; height: 48px; object-fit: contain; }
  .emergency span { display: block; font-size: .85rem; color: #888; }
  .emergency strong { color: #f5a623; font-size: 1.1rem; }
  .img-stack { position: relative; margin-bottom: 1.5rem; }
  .img-main { width: 100%; border-radius: 16px; object-fit: cover; height: 280px; }
  .img-secondary {
    position: absolute; bottom: -24px; left: -24px;
    width: 160px; height: 120px; object-fit: cover;
    border-radius: 12px; border: 4px solid #fff;
    box-shadow: 0 8px 30px rgba(0,0,0,.15);
  }
  .stat-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 2.5rem;
  }
  .stat {
    background: #f9f9f9; border-radius: 12px; padding: 1.25rem; text-align: center;
  }
  .stat-number { display: block; font-size: 2rem; font-weight: 800; color: #f5a623; }
  .stat-label { color: #666; font-size: .85rem; margin-top: .25rem; display: block; }
  @media (max-width: 768px) {
    .container { grid-template-columns: 1fr; }
    .img-secondary { display: none; }
  }
`],
})
export class FeaturesComponent {
  private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;

  features = computed(() => [
    { title: this.t()('feat.f1.title'), description: this.t()('feat.f1.desc') },
    { title: this.t()('feat.f2.title'), description: this.t()('feat.f2.desc') },
    { title: this.t()('feat.f3.title'), description: this.t()('feat.f3.desc') },
    { title: this.t()('feat.f4.title'), description: this.t()('feat.f4.desc') },
  ]);

  stats = computed(() => [
    { value: '50K+',  label: this.t()('feat.stat1') },
    { value: '1200+', label: this.t()('feat.stat2') },
    { value: '99%',   label: this.t()('feat.stat3') },
    { value: '4.9★',  label: this.t()('feat.stat4') },
  ]);
}