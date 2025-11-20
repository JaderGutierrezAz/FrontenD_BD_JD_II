// src/app/models/itineraries.ts

export interface ItineraryI {
  day: string;
  hour: string;
  route_id: number;
}

export interface ItineraryResponseI {
  id: number;
  day: string;
  hour: string;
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
