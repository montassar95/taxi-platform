import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingForms } from './booking-forms';

describe('BookingForms', () => {
  let component: BookingForms;
  let fixture: ComponentFixture<BookingForms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookingForms],
    }).compileComponents();

    fixture = TestBed.createComponent(BookingForms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
