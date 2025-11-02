import { Component, OnInit } from '@angular/core';
import { MediaAsset } from '../../core/models/media-asset.model';
import { MediaAssetService } from '../../core/services/media-asset.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageEvent } from '../../shared/paginator/paginator.component';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-media-asset-manager',
  standalone: false,
  templateUrl: './media-asset-manager.component.html',
  styleUrls: ['./media-asset-manager.component.scss']
})
export class MediaAssetManagerComponent implements OnInit {
  isLoading = true;
  assets: MediaAsset[] = [];
  
  totalCount = 0;
  pageSize = 10;
  pageIndex = 0;
  
  isEditModalOpen = false;
  editingAsset: MediaAsset | null = null;
  isConfirmModalOpen = false;
  assetToDeleteId: number | null = null;

  searchControl = new FormControl('');

  constructor(
    private assetService: MediaAssetService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.pageIndex = 0;
      this.loadAssets();
    });
    this.loadAssets();
  }

  loadAssets(event?: PageEvent): void {
    this.isLoading = true;
    this.pageIndex = event ? event.pageIndex : 0;
    this.pageSize = event ? event.pageSize : 10;
    const searchQuery = this.searchControl.value || undefined;

    this.assetService.getAssets(this.pageIndex + 1, this.pageSize, searchQuery).subscribe({
      next: (response) => {
        const pagedResult = response.data;
        this.assets = pagedResult.items;
        this.totalCount = pagedResult.totalCount;
        this.isLoading = false;
      },
      error: (err) => {
        console.error("Failed to load media assets", err);
        this.notificationService.show('Failed to load media assets.', 'error');
        this.isLoading = false;
      }
    });
  }

  openEditDialog(asset?: MediaAsset): void {
    this.editingAsset = asset || null;
    this.isEditModalOpen = true;
  }

  closeEditDialog(): void {
    this.isEditModalOpen = false;
    this.editingAsset = null;
  }

  handleFormSubmit(asset: MediaAsset): void {
    const operation = asset.id
      ? this.assetService.updateAsset(asset.id, asset)
      : this.assetService.createAsset(asset);
    
    operation.subscribe({
      next: () => {
        this.notificationService.show('Media asset saved successfully!');
        this.closeEditDialog();
        this.loadAssets();
      },
      error: (err) => {
        console.error("Failed to save asset", err);
        this.notificationService.show('Failed to save asset.', 'error');
      }
    });
  }

  openConfirmDialog(id: number): void {
    this.assetToDeleteId = id;
    this.isConfirmModalOpen = true;
  }

  closeConfirmDialog(): void {
    this.isConfirmModalOpen = false;
    this.assetToDeleteId = null;
  }

  handleDeleteConfirm(): void {
    if (!this.assetToDeleteId) return;

    this.assetService.deleteAsset(this.assetToDeleteId).subscribe({
      next: () => {
        this.notificationService.show('Asset deleted successfully!');
        this.closeConfirmDialog();
        this.loadAssets();
      },
      error: (err) => {
        console.error("Failed to delete asset", err);
        this.notificationService.show('Failed to delete asset.', 'error');
        this.closeConfirmDialog();
      }
    });
  }
}