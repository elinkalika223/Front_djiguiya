import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PageDemaragePage } from './page-demarage.page';

describe('PageDemaragePage', () => {
  let component: PageDemaragePage;
  let fixture: ComponentFixture<PageDemaragePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PageDemaragePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
