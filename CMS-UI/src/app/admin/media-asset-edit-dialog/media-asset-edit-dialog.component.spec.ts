import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaAssetEditDialogComponent } from './media-asset-edit-dialog.component';

describe('MediaAssetEditDialogComponent', () => {
  let component: MediaAssetEditDialogComponent;
  let fixture: ComponentFixture<MediaAssetEditDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MediaAssetEditDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaAssetEditDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
