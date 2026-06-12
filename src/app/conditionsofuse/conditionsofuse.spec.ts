import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Conditionsofuse } from './conditionsofuse';

describe('Conditionsofuse', () => {
  let component: Conditionsofuse;
  let fixture: ComponentFixture<Conditionsofuse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Conditionsofuse],
    }).compileComponents();

    fixture = TestBed.createComponent(Conditionsofuse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
