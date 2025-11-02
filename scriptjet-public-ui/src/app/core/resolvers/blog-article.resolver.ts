import { inject } from '@angular/core';
import { ResolveFn, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { BlogArticle } from '../models/blog-article.model';
import { BlogService } from '../services/blog.service';

export const blogArticleResolver: ResolveFn<BlogArticle> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
): Observable<BlogArticle> => {
    const blogService = inject(BlogService);
    const slug = route.paramMap.get('slug');

    if (!slug) {
        throw new Error('Blog article slug not provided in route.');
    }

    return blogService.getArticleBySlug(slug);
};