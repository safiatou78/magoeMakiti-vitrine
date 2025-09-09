// header-categorie.component.ts
import { Component, OnInit, Renderer2 } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ICategory } from '../../../types/category-type';
import { CategoryService } from '../../../services/categorie/category.service';
import { cp } from 'fs';


@Component({
  selector: 'app-header-categorie',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header-categorie.component.html',
  styleUrl: './header-categorie.component.scss',
  standalone: true
})
export class HeaderCategorieComponent implements OnInit {
  public categoryItems: ICategory[] = [];
  public isActive: boolean = false;

  constructor(
    private router: Router,
    private renderer: Renderer2,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    // Récupération dynamique des catégories depuis l'API
    this.categoryService.getCategories().subscribe({
      next: (categories: ICategory[]) => {
        // Ici, tu peux filtrer par type si nécessaire, par exemple "electronics"
        this.categoryItems = categories
        .filter(c => c.productType === 'electronics')
        
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des catégories', err);
      }
    });
  }

  public handleActive(): void {
    this.isActive = !this.isActive;
  }

  public handleParentCategory(value: string): void {
    const newCategory = value.toLowerCase().replace("&", "").split(" ").join("-");
    this.router.navigate(['/shop'], { queryParams: { category: newCategory } });
  }

  public handleSubCategory(value: string): void {
    const newCategory = value.toLowerCase().replace("&", "").split(" ").join("-");
    this.router.navigate(['/shop'], { queryParams: { subcategory: newCategory } });
  }
}
