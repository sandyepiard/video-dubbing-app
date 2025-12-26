import { TestBed } from '@angular/core/testing';

import { DubService } from './dub.service';

describe('DubService', () => {
  let service: DubService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DubService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
