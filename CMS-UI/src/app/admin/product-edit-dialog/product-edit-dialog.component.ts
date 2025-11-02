import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-edit-dialog',
  standalone: false,
  templateUrl: './product-edit-dialog.component.html',
  styleUrl: './product-edit-dialog.component.scss'
})

export class ProductEditDialogComponent implements OnInit {
  @Input() product: Product | null = null;
  @Output() save = new EventEmitter<Product>();
  @Output() cancel = new EventEmitter<void>();

  productForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.productForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      tagline: [''],
      isPublished: [false],
      marketingDescriptionMarkdown: ['', Validators.required],
      featuresList: ['', Validators.required],
      codeCanyonUrl: ['', Validators.required],
      liveDemoUrl: ['', Validators.required],
      metaTitle: ['', Validators.required],
      metaDescription: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.product) {
      const productData = { ...this.product };
      try {
        const featuresArray = JSON.parse(productData.featuresList);
        productData.featuresList = featuresArray.join(', ');
      } catch (e) {
        console.warn("Could not parse FeaturesList JSON", e);
      }
      this.productForm.patchValue(productData);
    }
  }

  onSave(): void {
    if (this.productForm.valid) {
      const formValue = { ...this.productForm.value };
      const featuresString = formValue.featuresList || '';
      const featuresArray = featuresString.split(',')
        .map((item: any) => item.trim())
        .filter((item: any) => item);
      formValue.featuresList = JSON.stringify(featuresArray);
      this.save.emit(formValue);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}