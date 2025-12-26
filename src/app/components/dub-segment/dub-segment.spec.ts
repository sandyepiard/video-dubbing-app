import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DubSegment } from './dub-segment';

describe('DubSegment', () => {
  let component: DubSegment;
  let fixture: ComponentFixture<DubSegment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DubSegment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DubSegment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
