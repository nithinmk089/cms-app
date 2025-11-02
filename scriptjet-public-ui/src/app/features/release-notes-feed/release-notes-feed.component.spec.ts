import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReleaseNotesFeedComponent } from './release-notes-feed.component';

describe('ReleaseNotesFeedComponent', () => {
  let component: ReleaseNotesFeedComponent;
  let fixture: ComponentFixture<ReleaseNotesFeedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReleaseNotesFeedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReleaseNotesFeedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
