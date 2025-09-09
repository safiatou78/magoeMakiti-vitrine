import { Component } from '@angular/core';
import category_data from '../../../data/category-data';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-electronic-category',
  imports: [CommonModule, RouterLink],
  templateUrl: './electronic-category.component.html',
  styleUrl: './electronic-category.component.scss'
})
export class ElectronicCategoryComponent {
  
  public category_items = category_data.filter(
    (c) => c.productType === "electronics"
  );

}
