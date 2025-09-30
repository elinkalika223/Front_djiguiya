import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotdepassoubliePage } from './motdepassoublie.page';

describe('MotdepassoubliePage', () => {
  let component: MotdepassoubliePage;
  let fixture: ComponentFixture<MotdepassoubliePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MotdepassoubliePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
