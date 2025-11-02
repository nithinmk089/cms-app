import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout/layout.component';
import { HomeComponent } from './features/home/home.component';
import { ProductDetailComponent } from './features/product-detail/product-detail.component';
import { BlogListComponent } from './features/blog-list/blog-list.component';
import { BlogDetailComponent } from './features/blog-detail/blog-detail.component';
import { FaqPageComponent } from './features/faq-page/faq-page.component';
import { ContactPageComponent } from './features/contact-page/contact-page.component';
import { ReleaseNotesFeedComponent } from './features/release-notes-feed/release-notes-feed.component';
import { ContentPageComponent } from './features/content-page/content-page.component';
import { ProductListComponent } from './features/product-list/product-list.component';
import { productDetailResolver } from './core/resolvers/product-detail.resolver';
import { blogArticleResolver } from './core/resolvers/blog-article.resolver';
import { SitemapComponent } from './features/sitemap/sitemap.component';


export const routes: Routes = [
  {
    path: 'sitemap.xml',
    component: SitemapComponent
  },
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomeComponent, pathMatch: 'full' },
      { path: 'products', component: ProductListComponent },
      { 
        path: 'products/:id', 
        component: ProductDetailComponent,
        resolve: { resolvedData: productDetailResolver }
      },
      { path: 'blog', component: BlogListComponent },
      { 
        path: 'blog/:slug', 
        component: BlogDetailComponent,
        resolve: { article: blogArticleResolver }
      },
      { path: 'faqs', component: FaqPageComponent },
      { path: 'contact', component: ContactPageComponent },
      { path: 'release-notes', component: ReleaseNotesFeedComponent },
      { 
        path: ':pageSlug', 
        component: ContentPageComponent 
      }
    ]
  },

  { path: '**', redirectTo: '', pathMatch: 'full' }
];