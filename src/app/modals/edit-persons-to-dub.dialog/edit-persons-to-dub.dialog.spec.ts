import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPersonsToDubDialog } from './edit-persons-to-dub.dialog';

describe('EditPersonsToDubDialog', () => {
  let component: EditPersonsToDubDialog;
  let fixture: ComponentFixture<EditPersonsToDubDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditPersonsToDubDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditPersonsToDubDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
