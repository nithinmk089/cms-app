import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard, RoleGuard } from '../core/guards/auth.guard';

// Import all manager components
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProductManagerComponent } from './product-manager/product-manager.component';
import { BlogManagerComponent } from './blog-manager/blog-manager.component';
import { FaqManagerComponent } from './faq-manager/faq-manager.component';
import { ContentPageManagerComponent } from './content-page-manager/content-page-manager.component';
import { MediaAssetManagerComponent } from './media-asset-manager/media-asset-manager.component';
import { ReleaseNoteManagerComponent } from './release-note-manager/release-note-manager.component';
import { TestimonialManagerComponent } from './testimonial-manager/testimonial-manager.component';
import { UserManagementComponent } from './user-management/user-management.component';
import { ContactSubmissionManagerComponent } from './contact-submission-manager/contact-submission-manager.component';
import { CategoryManagerComponent } from './category-manager/category-manager.component';


const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'products', component: ProductManagerComponent, canActivate: [RoleGuard], data: { roles: ['Admin', 'ContentEditor'] } },
      { path: 'blog', component: BlogManagerComponent, canActivate: [RoleGuard], data: { roles: ['Admin', 'ContentEditor'] } },
      { path: 'categories', component: CategoryManagerComponent, canActivate: [RoleGuard], data: { roles: ['Admin', 'ContentEditor'] } },
      { path: 'faqs', component: FaqManagerComponent, canActivate: [RoleGuard], data: { roles: ['Admin', 'ContentEditor'] } },
      { path: 'content-pages', component: ContentPageManagerComponent, canActivate: [RoleGuard], data: { roles: ['Admin', 'ContentEditor'] } },
      { path: 'release-notes', component: ReleaseNoteManagerComponent, canActivate: [RoleGuard], data: { roles: ['Admin', 'ContentEditor'] } },
      { path: 'testimonials', component: TestimonialManagerComponent, canActivate: [RoleGuard], data: { roles: ['Admin', 'ContentEditor'] } },
      { path: 'media-assets', component: MediaAssetManagerComponent, canActivate: [RoleGuard], data: { roles: ['Admin', 'ContentEditor'] } },
      { path: 'submissions', component: ContactSubmissionManagerComponent, canActivate: [RoleGuard], data: { roles: ['Admin', 'ContentEditor'] } },
      { path: 'users', component: UserManagementComponent, canActivate: [RoleGuard], data: { roles: ['Admin'] } },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }