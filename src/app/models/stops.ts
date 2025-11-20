// src/app/models/stops.ts

export interface StopI {
  id?: number;
  name: string;
  address: string;
  route_id: number;
}

export interface StopResponseI {
  id: number;
  name: string;
  address: string;
  route: {
    id: number;
    name: string;
    bus: {
      id: number;
      capacity: number;
      plate: string;
      driver: {
        id: number;
        name: string;
        phone: string;
        license: string;
      };
    };
  };
}
