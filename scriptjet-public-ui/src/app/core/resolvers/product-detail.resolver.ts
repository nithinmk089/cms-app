import { inject } from '@angular/core';
import { ResolveFn, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable, forkJoin } from 'rxjs';
import { Product } from '../models/product.model';
import { ReleaseNote } from '../models/release-note.model';
import { ProductService } from '../services/product.service';

export interface ProductPageData {
  product: Product;
  releaseNotes: ReleaseNote[];
}

export const productDetailResolver: ResolveFn<ProductPageData> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
): Observable<ProductPageData> => {
    const productService = inject(ProductService);
    const id = Number(route.paramMap.get('id'));

    if (!id) {
        throw new Error('Product ID not provided in route.');
    }

    return forkJoin({
        product: productService.getProductById(id),
        releaseNotes: productService.getReleaseNotesForProduct(id)
    });
};