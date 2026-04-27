import { Injectable } from '@angular/core';
import { Client, StompSubscription, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { BehaviorSubject, Observable } from 'rxjs';
import { Ride } from '../../models/ride.model';

export type WsStatus = 'DISCONNECTED' | 'CONNECTING' | 'CONNECTED' | 'ERROR';

@Injectable({ providedIn: 'root' })
export class WebsocketService {
  private client!: Client;
  private rideSubscription: StompSubscription | null = null;
  private takenSubscription: StompSubscription | null = null;

  private statusSubject = new BehaviorSubject<WsStatus>('DISCONNECTED');
  public status$: Observable<WsStatus> = this.statusSubject.asObservable();

  private rideSubject = new BehaviorSubject<Ride | null>(null);
  public ride$: Observable<Ride | null> = this.rideSubject.asObservable();

  private rideTakenSubject = new BehaviorSubject<string | null>(null);
  public rideTaken$: Observable<string | null> = this.rideTakenSubject.asObservable();

  private wsUrl = 'http://localhost:8080/ws';

  connect(driverId: string): void {
    if (this.client?.active) return;

    this.statusSubject.next('CONNECTING');

    this.client = new Client({
      webSocketFactory: () => new SockJS(this.wsUrl) as any,

      onConnect: () => {
        this.statusSubject.next('CONNECTED');
        console.log('WebSocket connecté ✅');
        this.subscribeToRides(driverId);
        this.subscribeToRideTaken();
      },

      onDisconnect: () => {
        this.statusSubject.next('DISCONNECTED');
        console.log('WebSocket déconnecté');
      },

      onStompError: (frame) => {
        this.statusSubject.next('ERROR');
        console.error('Erreur STOMP:', frame);
      },

      reconnectDelay: 5000,
    });

    this.client.activate();
  }

  // Courses envoyées à ce chauffeur
  private subscribeToRides(driverId: string): void {
    this.rideSubscription = this.client.subscribe(
      `/topic/driver/${driverId}/rides`,
      (message: IMessage) => {
        const ride: Ride = JSON.parse(message.body);
        console.log('Nouvelle course reçue:', ride);
        this.rideSubject.next(ride);
      }
    );
  }

  // Courses prises par un autre chauffeur
  private subscribeToRideTaken(): void {
    this.takenSubscription = this.client.subscribe(
      '/topic/rides/taken',
      (message: IMessage) => {
        console.log('Course prise:', message.body);
        this.rideTakenSubject.next(message.body);
      }
    );
  }

  sendPosition(driverId: string, lat: number, lng: number): void {
    if (!this.client?.active) return;
    this.client.publish({
      destination: '/app/driver/position',
      body: JSON.stringify({ driverId, lat, lng, timestamp: Date.now() })
    });
  }

  acceptRide(driverId: string, rideId: string): void {
    if (!this.client?.active) return;
    this.client.publish({
      destination: '/app/ride/accept',
      body: JSON.stringify({ driverId, rideId })
    });
  }

  disconnect(): void {
    this.rideSubscription?.unsubscribe();
    this.takenSubscription?.unsubscribe();
    this.client?.deactivate();
    this.statusSubject.next('DISCONNECTED');
    this.rideSubject.next(null);
    this.rideTakenSubject.next(null);
  }

  isConnected(): boolean {
    return this.statusSubject.value === 'CONNECTED';
  }
}