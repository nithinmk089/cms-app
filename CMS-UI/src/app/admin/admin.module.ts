import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { AdminRoutingModule } from './admin-routing.module';

// Import every single component that belongs to this module
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProductManagerComponent } from './product-manager/product-manager.component';
import { ProductEditDialogComponent } from './product-edit-dialog/product-edit-dialog.component';
import { BlogManagerComponent } from './blog-manager/blog-manager.component';
import { BlogEditDialogComponent } from './blog-edit-dialog/blog-edit-dialog.component';
import { FaqManagerComponent } from './faq-manager/faq-manager.component';
import { FaqEditDialogComponent } from './faq-edit-dialog/faq-edit-dialog.component';
import { ContentPageManagerComponent } from './content-page-manager/content-page-manager.component';
import { ContentPageEditDialogComponent } from './content-page-edit-dialog/content-page-edit-dialog.component';
import { MediaAssetManagerComponent } from './media-asset-manager/media-asset-manager.component';
import { MediaAssetEditDialogComponent } from './media-asset-edit-dialog/media-asset-edit-dialog.component';
import { ReleaseNoteManagerComponent } from './release-note-manager/release-note-manager.component';
import { ReleaseNoteEditDialogComponent } from './release-note-edit-dialog/release-note-edit-dialog.component';
import { TestimonialManagerComponent } from './testimonial-manager/testimonial-manager.component';
import { TestimonialEditDialogComponent } from './testimonial-edit-dialog/testimonial-edit-dialog.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { UserEditDialogComponent } from './user-edit-dialog/user-edit-dialog.component';
import { PasswordResetDialogComponent } from './password-reset-dialog/password-reset-dialog.component';
import { ContactSubmissionManagerComponent } from './contact-submission-manager/contact-submission-manager.component';
import { ContactSubmissionViewDialogComponent } from './contact-submission-view-dialog/contact-submission-view-dialog.component';
import { CategoryManagerComponent } from './category-manager/category-manager.component';
import { CategoryEditDialogComponent } from './category-edit-dialog/category-edit-dialog.component';

@NgModule({
  declarations: [
    AdminLayoutComponent, DashboardComponent, ProductManagerComponent, ProductEditDialogComponent,
    BlogManagerComponent, BlogEditDialogComponent, FaqManagerComponent, FaqEditDialogComponent,
    ContentPageManagerComponent, ContentPageEditDialogComponent, MediaAssetManagerComponent,
    MediaAssetEditDialogComponent, ReleaseNoteManagerComponent, ReleaseNoteEditDialogComponent,
    TestimonialManagerComponent, TestimonialEditDialogComponent, UserManagementComponent,
    UserEditDialogComponent, PasswordResetDialogComponent, ContactSubmissionManagerComponent,ContactSubmissionViewDialogComponent, CategoryManagerComponent, CategoryEditDialogComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    RouterModule,
    ReactiveFormsModule,
    SharedModule
  ]
})
export class AdminModule { }