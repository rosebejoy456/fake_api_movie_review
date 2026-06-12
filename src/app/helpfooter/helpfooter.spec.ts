import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Helpfooter } from './helpfooter';

describe('Helpfooter', () => {
  let component: Helpfooter;
  let fixture: ComponentFixture<Helpfooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Helpfooter],
    }).compileComponents();

    fixture = TestBed.createComponent(Helpfooter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
