import { TestBed } from '@angular/core/testing';

import { Pomme } from './pomme';

describe('Pomme', () => {
  let service: Pomme;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pomme);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
