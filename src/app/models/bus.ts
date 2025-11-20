export interface BusI {
  id?: number;
  capacity: number;
  plate: string;
  driver_id: number | null;
  driver_name?: string | null;
}

export interface BusResponseI {
  id: number;
  capacity: number;
  plate: string;
  driver_id: number | null;
  driver_name?: string | null;
}

