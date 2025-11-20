import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GetallComponent } from './getall';
import { ItinerariesService } from '../../../services/itineraries.service';
import { of } from 'rxjs';

describe('GetallComponent - Itineraries', () => {
  let component: GetallComponent;
  let fixture: ComponentFixture<GetallComponent>;

  const svcMock = {
    items$: of([]),
    getAll: () => of([])
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetallComponent],
      providers: [
        { provide: ItinerariesService, useValue: svcMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(GetallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should load itineraries on init', () => {
    component.load();
    expect(component.itineraries).toEqual([]);
  });

});

