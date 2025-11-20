export interface AttendanceI {
  id?: number;
  date: string;
  presence: boolean;
  route_id: number;
  student_id: number;
}

export interface AttendanceResponseI {
  id: number;
  date: string;
  presence: boolean;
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
  student: {
    id: number;
    name: string;
    grade: string;
    address: string;
    guardian: {
      id: number;
      name: string;
      phone: string;
      relationship: string;
    };
  };
}

