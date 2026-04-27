import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaxiMap } from './taxi-map';

describe('TaxiMap', () => {
  let component: TaxiMap;
  let fixture: ComponentFixture<TaxiMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaxiMap],
    }).compileComponents();

    fixture = TestBed.createComponent(TaxiMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
