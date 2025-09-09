import { Component } from '@angular/core';
import { HeaderPageComponent } from '../../shared/header/header-page/header-page.component';
import { HeroBannerComponent } from '../../shared/components/hero-banner/hero-banner.component';
import { ElectronicCategoryComponent } from '../../shared/components/category/electronic-category/electronic-category.component';
import { FeatureComponent } from '../../shared/components/feature/feature.component';
import { ElectronicTrendingProductsComponent } from '../../shop/product/electronics/electronic-trending-products/electronic-trending-products.component';
import { ElectronicOfferProductsComponent } from '../../shop/product/electronics/electronic-offer-products/electronic-offer-products.component';
import { ElectronicBlogAreaComponent } from '../../shared/components/blog/electronic/electronic-blog-area/electronic-blog-area.component';
import { FooterComponent } from '../../shared/footer/footer.component';


@Component({
  selector: 'app-home-page',
  imports: [
    HeaderPageComponent,
    HeroBannerComponent,
    ElectronicCategoryComponent,
    FeatureComponent,
    ElectronicTrendingProductsComponent,
    ElectronicOfferProductsComponent,
    ElectronicBlogAreaComponent,
    FooterComponent
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

}
