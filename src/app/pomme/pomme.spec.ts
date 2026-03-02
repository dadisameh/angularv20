import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pomme } from './pomme';

describe('Pomme', () => {
  let component: Pomme;
  let fixture: ComponentFixture<Pomme>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pomme]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pomme);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
