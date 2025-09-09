import { Component, Input } from '@angular/core';
import { IProduct } from '../../../shared/types/product-type';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../shared/services/product.service';
import { CommonModule, ViewportScroller } from '@angular/common';
import { StatusFilterComponent } from '../../filtering/status-filter/status-filter.component';
import { PriceFilterComponent } from '../../filtering/price-filter/price-filter.component';
import { CategoryFilterComponent } from '../../filtering/category-filter/category-filter.component';
import { BrandFilterComponent } from '../../filtering/brand-filter/brand-filter.component';
import { ResetFilterRouteComponent } from '../../filtering/reset-filter-route/reset-filter-route.component';
import { ProductListItemComponent } from '../../product/widget/product-list-item/product-list-item.component';
import { NiceSelectComponent } from '../../../shared/ui/nice-select/nice-select.component';
import { PaginationComponent } from '../../../shared/ui/pagination/pagination.component';
import { ProductItemTwoComponent } from '../../product/product-item-two/product-item-two.component';
import { TopRatedProductsComponent } from '../../product/widget/top-rated-products/top-rated-products.component';

@Component({
  selector: 'app-shop-area',
  imports: [
    StatusFilterComponent,
    PriceFilterComponent,
    CategoryFilterComponent,
    CommonModule,
    BrandFilterComponent,
    ResetFilterRouteComponent,
    ProductListItemComponent,
    NiceSelectComponent,
    PaginationComponent,
    ProductItemTwoComponent,
    TopRatedProductsComponent,
  ],
  templateUrl: './shop-area.component.html',
  styleUrl: './shop-area.component.scss',
})
export class ShopAreaComponent {
  @Input() listStyle: boolean = false;
  @Input() full_width: boolean = false;
  @Input() shop_1600: boolean = false;
  @Input() shop_right_side: boolean = false;
  @Input() shop_no_side: boolean = false;

  public products: IProduct[] = [];
  public minPrice: number = 0;
  public maxPrice!: number; // sera défini dans ngOnInit
  public niceSelectOptions: any[] = []; // sera défini dans ngOnInit
  public brands: string[] = [];
  public tags: string[] = [];
  public category: string | null = null;
  public subcategory: string | null = null;
  public status: string | null = null;
  public brand: string | null = null;
  public pageNo: number = 1;
  public pageSize: number = 9;
  public paginate: any = {}; // Pagination use only
  public sortBy: string = 'asc'; // Sorting Order
  public mobileSidebar: boolean = false;

  activeTab: string = this.listStyle ? 'list' : 'grid';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public productService: ProductService,
    private viewScroller: ViewportScroller
  ) {
    // Get Query params..
    this.route.queryParams.subscribe((params) => {
      this.minPrice = params['minPrice'] ? params['minPrice'] : this.minPrice;
      this.maxPrice = params['maxPrice'] ? params['maxPrice'] : this.maxPrice;
      this.brand = params['brand']
        ? params['brand'].toLowerCase().split(' ').join('-')
        : null;
      this.category = params['category']
        ? params['category'].toLowerCase().split(' ').join('-')
        : null;
      this.subcategory = params['subcategory']
        ? params['subcategory'].toLowerCase().split(' ').join('-')
        : null;
      this.status = params['status']
        ? params['status'].toLowerCase().split(' ').join('-')
        : null;
      this.pageNo = params['page'] ? params['page'] : this.pageNo;
      this.sortBy = params['sortBy'] ? params['sortBy'] : 'asc';

      // Get Filtered Products..
      this.productService.filterProducts().subscribe((response) => {
        // Sorting Filter
        this.products = this.productService.sortProducts(response, this.sortBy);

        // Category Filter
        if (this.category) {
          this.products = this.products.filter(
            (p) => p.parent.toLowerCase().split(' ').join('-') === this.category
          );
        }

        if (this.subcategory) {
          this.products = this.products.filter(
            (p) =>
              p.children.toLowerCase().replace('&', '').split(' ').join('-') ===
              this.subcategory
          );
        }

        // status Filter
        if (this.status) {
          if (this.status === 'on-sale') {
            this.products = this.products.filter((p) => p.discount > 0);
          } else if (this.status === 'in-stock') {
            this.products = this.products.filter(
              (p) => p.status === 'in-stock'
            );
          } else if (this.status === 'out-of-stock') {
            this.products = this.products.filter(
              (p) => p.status === 'out-of-stock' || p.quantity === 0
            );
          }
        }

        // brand filtering
        if (this.brand) {
          this.products = this.products.filter(
            (p) => p.brand.name.toLowerCase() === this.brand
          );
        }

        // Price Filter
        this.products = this.products.filter(
          (p) =>
            p.price >= Number(this.minPrice) && p.price <= Number(this.maxPrice)
        );

        // Paginate Products
        this.paginate = this.productService.getPager(
          this.products.length,
          Number(+this.pageNo),
          this.pageSize
        );
        this.products = this.products.slice(
          this.paginate.startIndex,
          this.paginate.endIndex + 1
        );
      });
    });
  }

  ngOnInit() {
    this.activeTab = this.listStyle ? 'list' : 'grid';
    this.maxPrice = this.productService.maxPrice; // ✅ initialisation ici
    this.niceSelectOptions = this.productService.filterSelect; // ✅ initialisation ici
  }

  handleActiveTab(tab: string) {
    this.activeTab = tab;
  }
  changeFilterSelect(selectedOption: { value: string, text: string }) {
    this.sortByFilter(selectedOption.value)
  }
  // Append filter value to Url
  updateFilter(tags: any) {
    tags.page = null; // Reset Pagination
  }

  // SortBy Filter
  sortByFilter(value: string) {
    this.router
      .navigate([], {
        relativeTo: this.route,
        queryParams: { sortBy: value ? value : null },
        queryParamsHandling: 'merge',
        skipLocationChange: false,
      })
      .finally(() => {
        this.viewScroller.setOffset([120, 120]);
        this.viewScroller.scrollToAnchor('products'); // Anchor Link
      });
  }

  // product Pagination
  setPage(page: number) {
    this.router
      .navigate([], {
        relativeTo: this.route,
        queryParams: { page: page },
        queryParamsHandling: 'merge',
        skipLocationChange: false,
      })
      .finally(() => {
        this.viewScroller.setOffset([120, 120]);
        this.viewScroller.scrollToAnchor('products'); // Anchor Link
      });
  }

  handleResetFilter() {
    this.minPrice = 0;
    this.maxPrice = this.productService.maxPrice;
    this.pageNo = 1;
    this.router.navigate(['shop']);
  }
}
