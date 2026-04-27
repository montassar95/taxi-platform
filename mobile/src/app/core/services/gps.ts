import { Injectable } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import { BehaviorSubject, Observable } from 'rxjs';
import { Capacitor } from '@capacitor/core';

export interface GpsPosition {
  lat: number;
  lng: number;
  accuracy: number;
  timestamp: number;
}

export type GpsState = 'idle' | 'loading' | 'active' | 'denied';

@Injectable({ providedIn: 'root' })
export class GpsService {
  private positionSubject = new BehaviorSubject<GpsPosition | null>(null);
  public position$: Observable<GpsPosition | null> = this.positionSubject.asObservable();

  private stateSubject = new BehaviorSubject<GpsState>('idle');
  public state$: Observable<GpsState> = this.stateSubject.asObservable();

  private watchId: string | null = null;
  private browserWatchId: number | null = null;
  private isTracking = false;

  async requestPermission(): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) return true;
    const permission = await Geolocation.requestPermissions();
    return permission.location === 'granted';
  }

  async startTracking(): Promise<void> {
    if (this.isTracking) return;

    this.stateSubject.next('loading');

    const granted = await this.requestPermission();
    if (!granted) {
      this.stateSubject.next('denied');
      return;
    }

    this.isTracking = true;
    this.stateSubject.next('active');

    // Navigateur web
    if (!Capacitor.isNativePlatform()) {
      if (!navigator.geolocation) {
        this.stateSubject.next('denied');
        return;
      }
      this.browserWatchId = navigator.geolocation.watchPosition(
        (position) => {
          this.positionSubject.next({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
          });
        },
        (err) => {
          console.error('GPS refusé:', err);
          this.stateSubject.next('denied');
          this.isTracking = false;
        },
        { enableHighAccuracy: true }
      );
      return;
    }

    // Mobile natif
    this.watchId = await Geolocation.watchPosition(
      { enableHighAccuracy: true, timeout: 10000 },
      (position, err) => {
        if (err) {
          this.stateSubject.next('denied');
          this.isTracking = false;
          return;
        }
        if (position) {
          this.positionSubject.next({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp,
          });
        }
      }
    );
  }

  async stopTracking(): Promise<void> {
    if (this.browserWatchId !== null) {
      navigator.geolocation.clearWatch(this.browserWatchId);
      this.browserWatchId = null;
    }
    if (this.watchId) {
      await Geolocation.clearWatch({ id: this.watchId });
      this.watchId = null;
    }
    this.isTracking = false;
    this.positionSubject.next(null);
    this.stateSubject.next('idle');
  }

  async getCurrentPosition(): Promise<GpsPosition | null> {
    try {
      if (!Capacitor.isNativePlatform()) {
        return new Promise((resolve) => {
          navigator.geolocation.getCurrentPosition(
            (pos) => resolve({
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              accuracy: pos.coords.accuracy,
              timestamp: pos.timestamp,
            }),
            () => resolve(null)
          );
        });
      }
      const position = await Geolocation.getCurrentPosition({ enableHighAccuracy: true });
      return {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: position.timestamp,
      };
    } catch (err) {
      console.error('Erreur position:', err);
      return null;
    }
  }

  isCurrentlyTracking(): boolean {
    return this.isTracking;
  }
}