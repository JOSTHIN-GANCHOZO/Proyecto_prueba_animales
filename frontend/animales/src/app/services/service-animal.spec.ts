import { TestBed } from '@angular/core/testing';

import { ServiceAnimal } from './service-animal';

describe('ServiceAnimal', () => {
  let service: ServiceAnimal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceAnimal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
