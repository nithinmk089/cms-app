import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestimonialEditDialogComponent } from './testimonial-edit-dialog.component';

describe('TestimonialEditDialogComponent', () => {
  let component: TestimonialEditDialogComponent;
  let fixture: ComponentFixture<TestimonialEditDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestimonialEditDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestimonialEditDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
