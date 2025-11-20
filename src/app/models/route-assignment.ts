export interface RouteAssignmentI {
  date: string;
  student_id: number;
  route_id: number;
}

export interface RouteAssignmentResponseI {
  id: number;
  date: string;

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
