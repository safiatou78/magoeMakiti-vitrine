import { CommonModule, isPlatformBrowser, ViewportScroller } from '@angular/common';
import { Component, EventEmitter, Inject, Input, Output, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';  // ⚠️ tu avais importé `Router` depuis express → corrigé ici
import { ProductService } from '../../../shared/services/product.service';
import { NgxSliderModule, Options } from '@angular-slider/ngx-slider'; // si tu utilises ngx-slider




@Component({
  selector: 'app-price-filter',
  imports: [CommonModule, NgxSliderModule],
  templateUrl: './price-filter.component.html',
  styleUrl: './price-filter.component.scss'
})
export class PriceFilterComponent {
  @Output() priceFilter: EventEmitter<any> = new EventEmitter<any>();

  // define min, max and range
  @Input() min!: number;
  @Input() max!: number;

  public collapse: boolean = true;
  public isBrowser: boolean = false;

  public price!: { minPrice: number; maxPrice: number };  // ✅ sera initialisé plus tard
  public options!: Options; // ✅ idem

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    public productService: ProductService,
    private route: ActivatedRoute,
    private router: Router,
    private viewScroller: ViewportScroller,
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.isBrowser = true; // for ssr
    }
  }

  ngOnInit(): void {
    // ✅ Initialisation ici après que le service soit injecté
    this.price = {
      minPrice: 0,
      maxPrice: this.productService.maxPrice,
    };

    this.options = {
      floor: 0,
      ceil: this.productService.maxPrice,
      hidePointerLabels: true,
    };
  }

  // Range Changed
  appliedFilter(event: any) {
    this.price = { minPrice: event.value, maxPrice: event.highValue };
    this.priceFilter.emit(this.price);
  }

  // handle price filtering
  handlePriceRoute () {
    this.router
      .navigate([], {
        relativeTo: this.route,
        queryParams: this.price,
        queryParamsHandling: 'merge', // preserve the existing query params in the route
        skipLocationChange: false, // do trigger navigation
      })
      .finally(() => {
        this.viewScroller.setOffset([120, 120]);
        this.viewScroller.scrollToAnchor('products');
      });
  }
}
