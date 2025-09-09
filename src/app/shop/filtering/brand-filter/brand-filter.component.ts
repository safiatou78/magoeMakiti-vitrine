import { Component } from '@angular/core';
import { IBrand } from '../../../shared/types/brand-type';
import brands_data from '../../../shared/data/brand-data';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ProductService } from '../../../shared/services/product.service';
import { CommonModule, ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-brand-filter',
  imports: [CommonModule],
  templateUrl: './brand-filter.component.html',
  styleUrl: './brand-filter.component.scss'
})
export class BrandFilterComponent {
public brandsData: IBrand[] = brands_data;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private viewScroller: ViewportScroller,
    public productService: ProductService
  ) {}

  handleBrandRoute(value: string) {
    const newBrand = value.toLowerCase().replace('&', '').split(' ').join('-');
    // Define the query parameters as an object
    const queryParams: Params = {
      brand: newBrand,
    };
    this.router
      .navigate([], {
        relativeTo: this.route,
        queryParams, // Pass the queryParams object here
        queryParamsHandling: 'merge',
        skipLocationChange: false,
      })
      .finally(() => {
        this.viewScroller.setOffset([120, 120]);
        this.viewScroller.scrollToAnchor('products'); // Anchore Link
      });
  }
}
