import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReleaseNoteEditDialogComponent } from './release-note-edit-dialog.component';

describe('ReleaseNoteEditDialogComponent', () => {
  let component: ReleaseNoteEditDialogComponent;
  let fixture: ComponentFixture<ReleaseNoteEditDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReleaseNoteEditDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReleaseNoteEditDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
