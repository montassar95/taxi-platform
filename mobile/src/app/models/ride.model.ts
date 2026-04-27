export interface Ride {
  id: string;
  passengerName: string;
  pickupAddress: string;
  dropoffAddress: string;
  pickupLat: number;
  pickupLng: number;
  status: 'PENDING' | 'ACCEPTED' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED' | 'SPONTANEOUS';
  rideDateTime?: string;
  spontaneous?: boolean;
  cancellationReason?: string;
}