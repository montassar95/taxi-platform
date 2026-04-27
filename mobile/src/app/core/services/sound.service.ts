import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SoundService {
  private audioContext: AudioContext | null = null;

  private getContext(): AudioContext {
    if (!this.audioContext) {
      this.audioContext = new AudioContext();
    }
    return this.audioContext;
  }

  // Sonnerie d'alerte course
  playRideAlert(): void {
    try {
      const ctx = this.getContext();

      // 3 bips successifs
      [0, 0.3, 0.6].forEach(delay => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(880, ctx.currentTime + delay);
        oscillator.frequency.setValueAtTime(1100, ctx.currentTime + delay + 0.1);

        gainNode.gain.setValueAtTime(0.8, ctx.currentTime + delay);
        gainNode.gain.exponentialRampToValueAtTime(
          0.001, ctx.currentTime + delay + 0.25
        );

        oscillator.start(ctx.currentTime + delay);
        oscillator.stop(ctx.currentTime + delay + 0.25);
      });
    } catch (err) {
      console.error('Erreur son:', err);
    }
  }

  // Son acceptation
  playAcceptSound(): void {
    try {
      const ctx = this.getContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, ctx.currentTime);
      oscillator.frequency.setValueAtTime(660, ctx.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(880, ctx.currentTime + 0.2);

      gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 0.4);
    } catch (err) {
      console.error('Erreur son:', err);
    }
  }
}