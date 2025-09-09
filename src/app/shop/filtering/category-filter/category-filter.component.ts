import { Component, OnInit } from '@angular/core';
import { ICategory } from '../../../shared/types/category-type';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { CommonModule, ViewportScroller } from '@angular/common';
import { ProductService } from '../../../shared/services/product.service';
import { CategoryService } from '../../../shared/services/categorie/category.service'; // <-- ton service

@Component({
  selector: 'app-category-filter',
  imports: [CommonModule],
  templateUrl: './category-filter.component.html',
  styleUrl: './category-filter.component.scss',
  standalone: true
})
export class CategoryFilterComponent implements OnInit {
  public categoryData: ICategory[] = []; // ← plus besoin de category_data
  activeQuery: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private viewScroller: ViewportScroller,
    public productService: ProductService,
    private categoryService: CategoryService // <-- injecté
  ) {}

  ngOnInit(): void {
    // Récupération des catégories depuis le service
    this.categoryService.getCategories().subscribe({
      next: (categories: ICategory[]) => {
        this.categoryData = categories.filter(c => c.productType === 'electronics'); // si tu veux filtrer
        console.log('Catégories récupérées :', this.categoryData);
      },
      error: (err) => console.error('Erreur récupération catégories', err)
    });

    this.route.queryParams.subscribe((queryParams) => {
      this.activeQuery = queryParams['category'];
    });
  }

  handleCategoryRoute(value: string): void {
    const newCategory = value.toLowerCase().replace('&', '').split(' ').join('-');

    const queryParams: Params = {
      category: newCategory,
    };

    this.router
      .navigate([], {
        relativeTo: this.route,
        queryParams,
        queryParamsHandling: 'merge',
        skipLocationChange: false,
      })
      .finally(() => {
        this.viewScroller.setOffset([120, 120]);
        this.viewScroller.scrollToAnchor('products');
      });
  }
}
