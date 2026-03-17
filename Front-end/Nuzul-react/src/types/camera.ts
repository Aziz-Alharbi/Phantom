export interface Camera {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline' | 'recording' | 'paused';
  lastSeen?: string;
  resolution?: string;
  notes?: string;
}

export type CameraPayload = Omit<Camera, 'id'>;
