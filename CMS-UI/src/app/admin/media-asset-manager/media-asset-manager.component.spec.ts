import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaAssetManagerComponent } from './media-asset-manager.component';

describe('MediaAssetManagerComponent', () => {
  let component: MediaAssetManagerComponent;
  let fixture: ComponentFixture<MediaAssetManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MediaAssetManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MediaAssetManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
