import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpontaneousPage } from './spontaneous.page';

describe('SpontaneousPage', () => {
  let component: SpontaneousPage;
  let fixture: ComponentFixture<SpontaneousPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SpontaneousPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
