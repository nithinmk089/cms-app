import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactSubmissionManagerComponent } from './contact-submission-manager.component';

describe('ContactSubmissionManagerComponent', () => {
  let component: ContactSubmissionManagerComponent;
  let fixture: ComponentFixture<ContactSubmissionManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactSubmissionManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactSubmissionManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
