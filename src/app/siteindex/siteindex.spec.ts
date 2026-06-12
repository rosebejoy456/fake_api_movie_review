import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Siteindex } from './siteindex';

describe('Siteindex', () => {
  let component: Siteindex;
  let fixture: ComponentFixture<Siteindex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Siteindex],
    }).compileComponents();

    fixture = TestBed.createComponent(Siteindex);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
