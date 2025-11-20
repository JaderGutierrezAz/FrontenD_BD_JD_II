import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Delete } from './delete';
import { ItinerariesService } from '../../../services/itineraries.service';
import { of } from 'rxjs';

describe('Itineraries Delete', () => {
  let component: Delete;
  let fixture: ComponentFixture<Delete>;

  const svcMock = {
    getOne: () =>
      of({
        id: 1,
        day: 'Lunes',
        hour: '06:00:00',
        route: {
          id: 1,
          name: 'Ruta X',
          bus: {
            id: 1,
            plate: 'AAA-000',
            capacity: 30,
            driver: {
              id: 1,
              name: 'Pedro',
              phone: '123',
              license: 'XYZ'
            }
          }
        }
      }),
    delete: () => of({})
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Delete],
      providers: [{ provide: ItinerariesService, useValue: svcMock }]
    }).compileComponents();

    fixture = TestBed.createComponent(Delete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
