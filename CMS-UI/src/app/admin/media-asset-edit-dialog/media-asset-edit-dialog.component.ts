import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MediaAsset } from '../../core/models/media-asset.model';

@Component({
  selector: 'app-media-asset-edit-dialog',
  standalone: false,
  templateUrl: './media-asset-edit-dialog.component.html',
  styleUrl: './media-asset-edit-dialog.component.scss'
})

export class MediaAssetEditDialogComponent implements OnInit {
  @Input() asset: MediaAsset | null = null;
  @Output() save = new EventEmitter<MediaAsset>();
  @Output() cancel = new EventEmitter<void>();

  assetForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.assetForm = this.fb.group({
      id: [null],
      fileName: ['', Validators.required],
      url: ['', Validators.required],
      altText: ['']
    });
  }

  ngOnInit(): void {
    if (this.asset) {
      this.assetForm.patchValue(this.asset);
    }
  }

  onSave(): void {
    if (this.assetForm.valid) {
      this.save.emit(this.assetForm.value);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}