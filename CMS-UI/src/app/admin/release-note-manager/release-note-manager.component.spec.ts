import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReleaseNoteManagerComponent } from './release-note-manager.component';

describe('ReleaseNoteManagerComponent', () => {
  let component: ReleaseNoteManagerComponent;
  let fixture: ComponentFixture<ReleaseNoteManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReleaseNoteManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReleaseNoteManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
