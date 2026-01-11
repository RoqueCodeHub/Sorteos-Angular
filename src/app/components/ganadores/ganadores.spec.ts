import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ganadores } from './ganadores';

describe('Ganadores', () => {
  let component: Ganadores;
  let fixture: ComponentFixture<Ganadores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ganadores]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ganadores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
