import { TestBed } from '@angular/core/testing';

import { DubDisplayerService } from './dub-displayer.service';

describe('DubDisplayerService', () => {
  let service: DubDisplayerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DubDisplayerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
