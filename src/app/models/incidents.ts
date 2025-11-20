export interface IncidentI {
  id?: number;
  date: string;
  hour: string;
  severity: string;
  bus_id: number | null;
}

export interface IncidentResponseI {
  id: number;
  date: string;
  hour: string;
  severity: string;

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
}
