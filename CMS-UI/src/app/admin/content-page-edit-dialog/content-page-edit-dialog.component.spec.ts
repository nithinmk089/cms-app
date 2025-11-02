import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContentPageEditDialogComponent } from './content-page-edit-dialog.component';

describe('ContentPageEditDialogComponent', () => {
  let component: ContentPageEditDialogComponent;
  let fixture: ComponentFixture<ContentPageEditDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContentPageEditDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContentPageEditDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
