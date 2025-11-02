import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of } from 'rxjs';
import { BlogService } from '../../core/services/blog.service';
import { BlogArticle } from '../../core/models/blog-article.model';
import { PagedResult } from '../../core/models/api-response.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap, map } from 'rxjs/operators'; // <-- IMPORT MAP HERE
import { CardComponent } from '../../shared/components/card/card.component';
import { Category } from '../../core/models/category.model';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, CardComponent, RouterLink],
  templateUrl: './blog-list.component.html',
  styleUrl: './blog-list.component.scss'
})
export class BlogListComponent implements OnInit {
  private blogService = inject(BlogService);
  private route = inject(ActivatedRoute);
  
  articles$!: Observable<BlogArticle[]>;
  categories$!: Observable<Category[]>;
  activeCategorySlug: string | null = null;

  ngOnInit(): void {
    this.categories$ = this.blogService.getAllCategories();
    this.articles$ = this.route.queryParamMap.pipe(
      switchMap(params => {
        this.activeCategorySlug = params.get('category');
        if (this.activeCategorySlug) {
          return this.blogService.getArticlesByCategory(this.activeCategorySlug);
        } else {
          return this.blogService.getPublishedArticles(1, 100).pipe(
            map((pagedResult: PagedResult<BlogArticle>) => pagedResult.items)
          );
        }
      })
    );
  }
}