import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteBarberDialogComponent } from './delete-barber-dialog.component';

describe('DeleteBarberDialogComponent', () => {
  let component: DeleteBarberDialogComponent;
  let fixture: ComponentFixture<DeleteBarberDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteBarberDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteBarberDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
