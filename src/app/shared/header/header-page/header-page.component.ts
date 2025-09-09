//header page component

import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MenuBarComponent } from '../header-com/menu-bar/menu-bar.component';
// import { CartSidebarComponent } from '../../components/offcanvas/cart-sidebar/cart-sidebar.component';
import { MobileSidebarComponent } from '../../components/offcanvas/mobile-sidebar/mobile-sidebar.component';
import { NiceSelectComponent } from '../../ui/nice-select/nice-select.component'; //selection des langues
import { HeaderCategorieComponent } from '../header-com/header-categorie/header-categorie.component'; /*regle en dure*/
import { HeaderTopBarComponent } from '../header-com/header-top-bar/header-top-bar.component'; /*regle en dure*/
import { IProduct } from '../../types/product-type';
import { CartService } from '../../services/cart.service';
import { WishlistService } from '../../services/wishlist.service';
import { UtilsService } from '../../services/utils.service';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-header-page',
    imports: [
    CommonModule,
    HeaderTopBarComponent,
    MenuBarComponent,
    MobileSidebarComponent,
    NiceSelectComponent,
    HeaderCategorieComponent,
    RouterModule,
    FormsModule
  ],
  templateUrl: './header-page.component.html',
  styleUrl: './header-page.component.scss'
})
export class HeaderPageComponent {

  public products: IProduct[] = [];
  public searchText: string = '';
  public productType: string = '';

  constructor(
    public cartService: CartService,
    public wishlistService: WishlistService,
    public utilsService: UtilsService,
    private router: Router
  ) { }

  // select options for header category
  public niceSelectOptions = [
    { value: 'select-category', text: 'Select Categorie' },
    { value: 'electronics', text: 'Electronics' },
    { value: 'fashion', text: 'Fashion' },
    { value: 'beauty', text: 'Beauty' },
    { value: 'jewelry', text: 'Jewelry' },
  ];

  changeHandler(selectedOption: { value: string; text: string }) {
    console.log('Selected option:', selectedOption);
    this.productType = selectedOption.value;
  }

  headerSticky: boolean = false;

  // sticky nav
  @HostListener('window:scroll', ['$event']) 
  onscroll() {
    if (window.scrollY > 80) {
      this.headerSticky = true;
    } else {
      this.headerSticky = false;
    }
  }

  handleSearchSubmit() {
    const queryParams: { [key: string]: string | null } = {};
    if(!this.searchText && !this.productType){
      return
    }
    else {
      if (this.searchText) {
        queryParams['searchText'] = this.searchText;
      }
      if (this.productType) {
        queryParams['productType'] = this.productType;
      }
      this.router.navigate(['/pages/search'], { queryParams });
    }
  }

}
