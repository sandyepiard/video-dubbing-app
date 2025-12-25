import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DubDisplayer } from './dub-displayer';

describe('DubDisplayer', () => {
  let component: DubDisplayer;
  let fixture: ComponentFixture<DubDisplayer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DubDisplayer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DubDisplayer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
