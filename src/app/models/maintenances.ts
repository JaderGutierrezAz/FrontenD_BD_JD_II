export interface MaintenanceI {
  id?: number;
  type: string;
  date: string;
  hour: string;
  bus_id: number;
}

export interface MaintenanceResponseI {
  id: number;
  type: string;
  date: string;
  hour: string;
  bus: {
    id: number;
    plate: string;
    capacity: number;
    driver: {
      id: number;
      name: string;
      phone: string;
      license: string;
    };
  };
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
