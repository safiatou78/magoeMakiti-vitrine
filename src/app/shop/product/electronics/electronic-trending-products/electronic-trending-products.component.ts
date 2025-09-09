import { ChangeDetectorRef, Component } from '@angular/core';
import { IProduct } from '../../../../shared/types/product-type';
import { ProductService } from '../../../../shared/services/product.service';
import { ProductItemComponent } from '../product-item/product-item.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-electronic-trending-products',
  imports: [ProductItemComponent,CommonModule],
  templateUrl: './electronic-trending-products.component.html',
  styleUrl: './electronic-trending-products.component.scss'
})
export class ElectronicTrendingProductsComponent {
  public electronic_prd:IProduct[] = [];

  constructor(private cdr: ChangeDetectorRef,public productService: ProductService) {
    this.productService.products.subscribe((products) => {
      this.electronic_prd = products.filter((p) => p.productType === 'electronics');
      this.filteredProducts = this.getFilteredProducts();
    });
  }
  // tab
  public activeTab = 'Nouveau';
  public tabs = ['Nouveau', 'En Vedette', 'Meilleures Ventes'];
  // handleActiveTab
  handleActiveTab(tab: string): void {
    this.activeTab = tab;
    this.filteredProducts = this.getFilteredProducts(); // Update the filtered products
    this.cdr.detectChanges(); // Trigger change detection
  }
  // filtered Products
  filteredProducts = this.getFilteredProducts(); // Initialize with default filtering
  // get Filtered Products
  getFilteredProducts(): IProduct[] {
    if (this.activeTab === 'Nouveau') {
      return this.electronic_prd.slice(0, 8);
    } else if (this.activeTab === 'En Vedette') {
      return this.electronic_prd.filter((product) => product.featured);
    } else if (this.activeTab ==='Meilleures Ventes') {
      return this.electronic_prd
        .slice()
        .sort((a, b) => (b.sellCount ?? 0) - (a.sellCount ?? 0))
        .slice(0, 8);
    } else {
      return [];
    }
  }

}
