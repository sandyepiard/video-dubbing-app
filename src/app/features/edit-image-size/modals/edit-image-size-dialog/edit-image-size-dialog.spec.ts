import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditImageSizeDialog } from './edit-image-size-dialog';

describe('EditImageSizeDialog', () => {
  let component: EditImageSizeDialog;
  let fixture: ComponentFixture<EditImageSizeDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditImageSizeDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditImageSizeDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
