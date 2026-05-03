import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditServiceDialogsComponent } from './add-edit-service-dialogs.component';

describe('AddEditServiceDialogsComponent', () => {
  let component: AddEditServiceDialogsComponent;
  let fixture: ComponentFixture<AddEditServiceDialogsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditServiceDialogsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditServiceDialogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
