import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactSubmissionViewDialogComponent } from './contact-submission-view-dialog.component';

describe('ContactSubmissionViewDialogComponent', () => {
  let component: ContactSubmissionViewDialogComponent;
  let fixture: ComponentFixture<ContactSubmissionViewDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactSubmissionViewDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactSubmissionViewDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
