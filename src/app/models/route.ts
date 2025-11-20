export interface RouteCreateI {
  name: string;
  bus_id: number;
}

export interface RouteI {
  name: string;
  bus_id: number;
}

export interface RouteResponseI {
  id: number;
  name: string;
  bus: {
    id: number;
    plate: string;
    capacity: number;
    driver: {
      id: number;
      name: string;
      phone: string;
      license: string;
    }
  };
}

export interface RouteUpdateI {
  name: string;
  bus_id: number;
}

export interface RouteDeleteI {
  name: string;
  bus_id: number;
}
