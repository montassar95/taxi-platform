import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <div class="card">

        <div class="logo">
          <div class="logo-icon">🚖</div>
          <h1>NCK Taxi</h1>
          <span class="badge">Admin</span>
        </div>

        <h2>Connexion Admin</h2>
        <p class="subtitle">Accès réservé aux administrateurs</p>

        <div class="field">
          <label>Nom d'utilisateur</label>
          <input type="text" [(ngModel)]="username"
                 placeholder="admin" (keyup.enter)="login()" />
        </div>

        <div class="field">
          <label>Mot de passe</label>
          <input type="password" [(ngModel)]="password"
                 placeholder="••••••••" (keyup.enter)="login()" />
        </div>

        <div class="error" *ngIf="error">{{ error }}</div>

        <button class="btn" (click)="login()" [disabled]="loading">
          <span *ngIf="loading" class="spinner"></span>
          <span *ngIf="!loading">Se connecter</span>
        </button>

      </div>
    </div>
  `,
  styles: [`
    .page {
      min-height: 100vh;
      background: linear-gradient(135deg, #0b0f1e 0%, #1a1a2e 100%);
      display: flex; align-items: center; justify-content: center;
      padding: 2rem;
    }
    .card {
      background: rgba(255,255,255,.04);
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 24px; padding: 3rem 2.5rem;
      width: 100%; max-width: 420px;
      backdrop-filter: blur(20px);
    }
    .logo {
      display: flex; align-items: center; justify-content: center;
      gap: .75rem; margin-bottom: 2rem;
    }
    .logo-icon { font-size: 2rem; }
    h1 { font-size: 1.5rem; font-weight: 800; color: #f5a623; margin: 0; }
    .badge {
      background: rgba(245,166,35,.15);
      border: 1px solid rgba(245,166,35,.3);
      color: #f5a623; font-size: .72rem; font-weight: 800;
      padding: .2rem .6rem; border-radius: 20px;
    }
    h2 { font-size: 1.4rem; font-weight: 800; color: #fff;
         text-align: center; margin: 0 0 .4rem; }
    .subtitle { color: rgba(255,255,255,.4); text-align: center;
                font-size: .88rem; margin-bottom: 2rem; }
    .field { display: flex; flex-direction: column; gap: .4rem; margin-bottom: 1rem; }
    label { font-size: .72rem; font-weight: 700; letter-spacing: .06em;
            text-transform: uppercase; color: rgba(255,255,255,.4); }
    input {
      background: rgba(255,255,255,.07);
      border: 1px solid rgba(255,255,255,.12);
      border-radius: 12px; padding: .8rem 1rem;
      color: #fff; font-size: .95rem; outline: none;
      transition: border-color .2s;
    }
    input:focus { border-color: rgba(245,166,35,.5); }
    input::placeholder { color: rgba(255,255,255,.22); }
    .error {
      background: rgba(248,113,113,.1);
      border: 1px solid rgba(248,113,113,.25);
      color: #f87171; border-radius: 10px;
      padding: .6rem 1rem; font-size: .85rem;
      text-align: center; margin-bottom: 1rem;
    }
    .btn {
      width: 100%; padding: .9rem;
      background: linear-gradient(135deg, #f5a623, #e07b1a);
      color: #fff; border: none; border-radius: 12px;
      font-size: 1rem; font-weight: 800; cursor: pointer;
      transition: all .2s;
      box-shadow: 0 8px 24px rgba(245,166,35,.3);
      display: flex; align-items: center; justify-content: center;
    }
    .btn:hover:not(:disabled) { transform: translateY(-2px); opacity: .9; }
    .btn:disabled { opacity: .6; cursor: not-allowed; }
    .spinner {
      width: 18px; height: 18px; border-radius: 50%;
      border: 2.5px solid rgba(255,255,255,.3);
      border-top-color: #fff;
      animation: spin .7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class AdminLoginComponent {
  username = '';
  password = '';
  loading  = false;
  error    = '';

  constructor(
    private adminService: AdminService,
    private router: Router
  ) {}

  login(): void {
    if (!this.username || !this.password) {
      this.error = 'Veuillez remplir tous les champs.';
      return;
    }
    this.loading = true;
    this.error   = '';

    this.adminService.login(this.username, this.password).subscribe({
      next: (res) => {
        if (res.role !== 'ADMIN') {
          this.error   = 'Accès refusé — compte non administrateur.';
          this.loading = false;
          return;
        }
        localStorage.setItem('token',    res.token);
        localStorage.setItem('role',     res.role);
        localStorage.setItem('adminName',res.name);
        this.router.navigate(['/admin/dashboard']);
      },
      error: () => {
        this.error   = 'Identifiants incorrects.';
        this.loading = false;
      }
    });
  }
}