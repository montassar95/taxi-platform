import { Component, inject } from '@angular/core';
import { TranslationService } from '../../i18n/translation.service';

@Component({
  selector: 'app-download',
  standalone: true,
  template: `
  <section class="section">
      <div class="container">

        <div class="content">
          <span class="badge">{{ t()('dl.eyebrow') }}</span>
          <h2>{{ t()('dl.title') }}</h2>
          <p>{{ t()('dl.subtitle') }}</p>
          <div class="store-btns">
            <a href="#" class="store-btn">
              <img src="images/appstore.png" alt="App Store" height="52" />
            </a>
            <a href="#" class="store-btn">
              <img src="images/playstore.png" alt="Google Play" height="52" />
            </a>
          </div>
        </div>

        <div class="mockup">
          <img src="images/download-app-taxi-mockup-3-1.png" alt="App mockup" />
        </div>

      </div>
    </section>
`,
styles: [`
  .section { padding: 5rem 1.5rem; background: linear-gradient(135deg, #1a1a2e, #0f3460); }
  .container {
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;
  }
  .badge {
    display: inline-block; background: rgba(245,166,35,.15); color: #f5a623;
    padding: .35rem 1rem; border-radius: 20px; font-weight: 600; font-size: .85rem; margin-bottom: 1rem;
  }
  h2 { font-size: 2rem; font-weight: 800; color: #fff; margin-bottom: 1rem; }
  p { color: rgba(255,255,255,.7); line-height: 1.7; margin-bottom: 2rem; }
  .store-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
  .store-btn {
    border-radius: 10px; overflow: hidden;
    transition: transform .2s; display: inline-block;
  }
  .store-btn:hover { transform: scale(1.05); }
  .store-btn img { display: block; }
  .mockup { text-align: center; }
  .mockup img { max-width: 100%; filter: drop-shadow(0 30px 60px rgba(0,0,0,.4)); }
  @media (max-width: 768px) {
    .container { grid-template-columns: 1fr; }
    .mockup { display: none; }
  }
`],
})
export class AppDownloadComponent {
  private i18n = inject(TranslationService);
  readonly t   = this.i18n.t;
}