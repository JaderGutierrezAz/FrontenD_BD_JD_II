import { Routes } from '@angular/router';

import { HomeComponent } from './components/home/home';

/* STUDENTS */
import { GetallComponent as StudentsGetall } from './components/students/getall/getall';
import { CreateComponent as StudentsCreate } from './components/students/create/create';
import { UpdateComponent as StudentsUpdate } from './components/students/update/update';
import { Delete as StudentsDelete } from './components/students/delete/delete';

/* GUARDIANS */
import { GetallComponent as GuardiansGetall } from './components/guardians/getall/getall';
import { CreateComponent as GuardiansCreate } from './components/guardians/create/create';
import { UpdateComponent as GuardiansUpdate } from './components/guardians/update/update';
import { Delete as GuardiansDelete } from './components/guardians/delete/delete';

/* DRIVERS */
import { GetallComponent as DriversGetall } from './components/drivers/getall/getall';
import { CreateComponent as DriversCreate } from './components/drivers/create/create';
import { UpdateComponent as DriversUpdate } from './components/drivers/update/update';
import { Delete as DriversDelete } from './components/drivers/delete/delete';

/* ROUTES */
import { Getall as RoutesGetall } from './components/routes/getall/getall';
import { Create as RoutesCreate } from './components/routes/create/create';
import { UpdateComponent as RoutesUpdate } from './components/routes/update/update';
import { Delete as RoutesDelete } from './components/routes/delete/delete';

/* BUSES */
import { GetallComponent as BusesGetall } from './components/buses/getall/getall';
import { CreateComponent as BusesCreate } from './components/buses/create/create';
import { UpdateComponent as BusesUpdate } from './components/buses/update/update';
import { Delete as BusesDelete } from './components/buses/delete/delete';

/* STOPS */
import { GetallComponent as StopsGetall } from './components/stops/getall/getall';
import { CreateComponent as StopsCreate } from './components/stops/create/create';
import { UpdateComponent as StopsUpdate } from './components/stops/update/update';
import { Delete as StopsDelete } from './components/stops/delete/delete';

/* ROUTE ASSIGNMENTS */
import { GetallComponent as AssignmentsGetall } from './components/route-assignments/getall/getall';
import { CreateComponent as AssignmentsCreate } from './components/route-assignments/create/create';
import { UpdateComponent as AssignmentsUpdate } from './components/route-assignments/update/update';
import { Delete as AssignmentsDelete } from './components/route-assignments/delete/delete';

/* ATTENDANCES */
import { GetallComponent as AttendancesGetall } from './components/attendances/getall/getall';
import { CreateComponent as AttendancesCreate } from './components/attendances/create/create';
import { UpdateComponent as AttendancesUpdate } from './components/attendances/update/update';
import { Delete as AttendancesDelete } from './components/attendances/delete/delete';

/* MAINTENANCES */
import { GetallComponent as MaintenancesGetall } from './components/maintenances/getall/getall';
import { CreateComponent as MaintenancesCreate } from './components/maintenances/create/create';
import { UpdateComponent as MaintenancesUpdate } from './components/maintenances/update/update';
import { Delete as MaintenancesDelete } from './components/maintenances/delete/delete';

/* INCIDENTS */
import { GetallComponent as IncidentsGetall } from './components/incidents/getall/getall';
import { CreateComponent as IncidentsCreate } from './components/incidents/create/create';
import { UpdateComponent as IncidentsUpdate } from './components/incidents/update/update';
import { Delete as IncidentsDelete } from './components/incidents/delete/delete';

/* ITINERARIES */
import { GetallComponent as itinerariesGetall } from './components/itineraries/getall/getall';
import { CreateComponent as itinerariesCreate } from './components/itineraries/create/create';
import { UpdateComponent as itinerariesUpdate } from './components/itineraries/update/update';
import { Delete as itinerariesDelete } from './components/itineraries/delete/delete';

export const routes: Routes = [
  { path: '', component: HomeComponent },

  /* STUDENTS */
  { path: 'students', component: StudentsGetall },
  { path: 'students/new', component: StudentsCreate },
  { path: 'students/edit/:id', component: StudentsUpdate },
  { path: 'students/delete/:id', component: StudentsDelete },

  /* GUARDIANS */
  { path: 'guardians', component: GuardiansGetall },
  { path: 'guardians/new', component: GuardiansCreate },
  { path: 'guardians/edit/:id', component: GuardiansUpdate },
  { path: 'guardians/delete/:id', component: GuardiansDelete },

  /* DRIVERS */
  { path: 'drivers', component: DriversGetall },
  { path: 'drivers/new', component: DriversCreate },
  { path: 'drivers/edit/:id', component: DriversUpdate },
  { path: 'drivers/delete/:id', component: DriversDelete },

  /* ROUTES */
  { path: 'routes', component: RoutesGetall },
  { path: 'routes/new', component: RoutesCreate },
  { path: 'routes/edit/:id', component: RoutesUpdate },
  { path: 'routes/delete/:id', component: RoutesDelete },

  /* BUSES */
  { path: 'buses', component: BusesGetall },
  { path: 'buses/new', component: BusesCreate },
  { path: 'buses/edit/:id', component: BusesUpdate },
  { path: 'buses/delete/:id', component: BusesDelete },

  /* ROUTE ASSIGNMENTS */
  { path: 'assignments', component: AssignmentsGetall },
  { path: 'assignments/new', component: AssignmentsCreate },
  { path: 'assignments/edit/:id', component: AssignmentsUpdate },
  { path: 'assignments/delete/:id', component: AssignmentsDelete },

  /* ATTENDANCES */
  { path: 'attendances', component: AttendancesGetall },
  { path: 'attendances/new', component: AttendancesCreate },
  { path: 'attendances/edit/:id', component: AttendancesUpdate },
  { path: 'attendances/delete/:id', component: AttendancesDelete },

  /* MAINTENANCES */
  { path: 'maintenances', component: MaintenancesGetall },
  { path: 'maintenances/new', component: MaintenancesCreate },
  { path: 'maintenances/edit/:id', component: MaintenancesUpdate },
  { path: 'maintenances/delete/:id', component: MaintenancesDelete },

  /* STOPS */
  { path: 'stops', component: StopsGetall },
  { path: 'stops/new', component: StopsCreate },
  { path: 'stops/edit/:id', component: StopsUpdate },
  { path: 'stops/delete/:id', component: StopsDelete },

  /* INCIDENTS */
  { path: 'incidents', component: IncidentsGetall },
  { path: 'incidents/new', component: IncidentsCreate },
  { path: 'incidents/edit/:id', component: IncidentsUpdate },
  { path: 'incidents/delete/:id', component: IncidentsDelete },

  /* ITINERARIES */
  { path: 'itineraries', component: itinerariesGetall },
  { path: 'itineraries/new', component: itinerariesCreate },
  { path: 'itineraries/edit/:id', component: itinerariesUpdate },
  { path: 'itineraries/delete/:id', component: itinerariesDelete }
];


