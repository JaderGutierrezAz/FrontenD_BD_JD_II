import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpdateComponent } from './update';
import { of } from 'rxjs';
import { ItinerariesService } from '../../../services/itineraries.service';
import { RouteService } from '../../../services/route.service';

describe('Itineraries UpdateComponent', () => {
  let component: UpdateComponent;
  let fixture: ComponentFixture<UpdateComponent>;

  const svcMock = {
    getOne: () => of({ id: 1, day: 'Lunes', hour: '10:00:00', route: { id: 1 } }),
    update: () => of({})
  };

  const routeSvcMock = {
    getAll: () => of({ results: [] })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateComponent],
      providers: [
        { provide: ItinerariesService, useValue: svcMock },
        { provide: RouteService, useValue: routeSvcMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

