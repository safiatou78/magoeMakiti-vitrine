import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';
import { ProductService } from '../../../../shared/services/product.service';
import { IProduct } from '../../../../shared/types/product-type';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductItemComponent } from '../product-item/product-item.component';

@Component({
  selector: 'app-electronic-offer-products',
  imports: [CommonModule, RouterLink, ProductItemComponent],
  templateUrl: './electronic-offer-products.component.html',
  styleUrl: './electronic-offer-products.component.scss'
})
export class ElectronicOfferProductsComponent {
  public electronic_prd: IProduct[] = [];
  public offer_products: IProduct[] = [];

  constructor(
    public productService: ProductService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.productService.products.subscribe((products) => {
      this.electronic_prd = products.filter((p) => p.productType === 'electronics');
      this.offer_products = this.electronic_prd.filter((p) => p.offerDate);
    });
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      new Swiper('.tp-product-offer-slider-active', {
        slidesPerView: 4,
        spaceBetween: 30,
        loop: false,
        modules: [Pagination],
        pagination: {
          el: ".tp-deals-slider-dot",
          clickable: true,
        },
        breakpoints: {
          1200: { slidesPerView: 3 },
          992: { slidesPerView: 2 },
          768: { slidesPerView: 2 },
          576: { slidesPerView: 1 },
          0: { slidesPerView: 1 },
        }
      });
    }
  }
}
