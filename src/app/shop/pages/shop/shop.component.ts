import { Component } from '@angular/core';
import { ShopAreaComponent } from '../shop-area/shop-area.component';
import { HeaderPageComponent } from '../../../shared/header/header-page/header-page.component';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { BreadcrumbPagesComponent } from '../../../shared/components/breadcrumb/breadcrumb-pages/breadcrumb-pages.component';

@Component({
  selector: 'app-shop',
  imports: [ShopAreaComponent,HeaderPageComponent,FooterComponent,BreadcrumbPagesComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.scss'
})
export class ShopComponent {

}
