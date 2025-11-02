import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContentPageManagerComponent } from './content-page-manager.component';

describe('ContentPageManagerComponent', () => {
  let component: ContentPageManagerComponent;
  let fixture: ComponentFixture<ContentPageManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContentPageManagerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContentPageManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
