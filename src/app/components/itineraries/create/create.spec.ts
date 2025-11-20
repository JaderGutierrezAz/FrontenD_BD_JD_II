import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateComponent } from './create';
import { of } from 'rxjs';
import { ItinerariesService } from '../../../services/itineraries.service';
import { RouteService } from '../../../services/route.service';

describe('Itineraries CreateComponent', () => {
  let component: CreateComponent;
  let fixture: ComponentFixture<CreateComponent>;

  const svcMock = {
    create: () => of({})
  };

  const routeSvcMock = {
    getAll: () => of({ results: [] })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateComponent],
      providers: [
        { provide: ItinerariesService, useValue: svcMock },
        { provide: RouteService, useValue: routeSvcMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

