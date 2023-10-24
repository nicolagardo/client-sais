import { TestBed } from '@angular/core/testing';

import { ItaSaludService } from './ita-salud.service';

describe('ItaSaludService', () => {
  let service: ItaSaludService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ItaSaludService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
