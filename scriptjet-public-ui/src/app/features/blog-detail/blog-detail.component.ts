import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { map, tap } from 'rxjs/operators';
import { BlogArticle } from '../../core/models/blog-article.model';
import { Title, Meta } from '@angular/platform-browser';
import { MarkdownViewComponent } from '../../shared/components/markdown-view/markdown-view.component';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, MarkdownViewComponent],
  templateUrl: './blog-detail.component.html',
  styleUrl: './blog-detail.component.scss'
})
export class BlogDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  article!: BlogArticle;

  ngOnInit(): void {
    this.route.data.pipe(
      map(data => data['article']),
      tap(article => this.updateMetaTags(article))
    ).subscribe(article => {
      this.article = article;
    });
  }

  private updateMetaTags(article: BlogArticle): void {
    if (article) {
      this.titleService.setTitle(article.metaTitle);
      this.metaService.updateTag({ name: 'description', content: article.metaDescription });
      this.metaService.updateTag({ property: 'og:title', content: article.metaTitle });
      this.metaService.updateTag({ property: 'og:description', content: article.metaDescription });
    }
  }
}