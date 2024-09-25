import { TestBed } from '@angular/core/testing';

import { GridTypesService } from './gridtypes.service';

describe('GridTypesService', () => {
  let service: GridTypesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GridTypesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
