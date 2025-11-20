export interface StudentI {
  id?: number;
  name: string;
  grade: string;
  address: string;
  guardian_id: number; 
}

export interface StudentResponseI {
  id: number;
  name: string;
  grade: string;
  address: string;
  guardian_id: number;
  guardian_name?: string;
}

