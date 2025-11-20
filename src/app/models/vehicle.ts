export interface VehicleI {
  id?: number;
  plate: string;
  model: string;
  capacity: number;
  driver: number;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface VehicleResponseI {
  id: number;
  plate: string;
  model: string;
  capacity: number;
  driver_name?: string;
}
