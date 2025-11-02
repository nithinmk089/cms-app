import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Testimonial } from '../../core/models/testimonial.model';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-testimonial-edit-dialog',
  standalone: false,
  templateUrl: './testimonial-edit-dialog.component.html',
  styleUrl: './testimonial-edit-dialog.component.scss'
})

export class TestimonialEditDialogComponent implements OnInit {
  @Input() testimonial: Testimonial | null = null;
  @Input() products: Product[] = [];
  @Output() save = new EventEmitter<Testimonial>();
  @Output() cancel = new EventEmitter<void>();

  testimonialForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.testimonialForm = this.fb.group({
      id: [null],
      productId: [null],
      customerName: ['', Validators.required],
      quote: ['', Validators.required],
      isFeatured: [false]
    });
  }

  ngOnInit(): void {
    if (this.testimonial) {
      this.testimonialForm.patchValue(this.testimonial);
    }
  }

  onSave(): void {
    if (this.testimonialForm.valid) {
      this.save.emit(this.testimonialForm.value);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
