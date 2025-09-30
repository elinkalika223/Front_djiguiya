import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChoixconnexionPage } from './choixconnexion.page';

describe('ChoixconnexionPage', () => {
  let component: ChoixconnexionPage;
  let fixture: ComponentFixture<ChoixconnexionPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ChoixconnexionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
