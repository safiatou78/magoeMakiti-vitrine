import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { IProduct } from '../types/product-type';
import { isPlatformBrowser } from '@angular/common';

const state = {
  compare_items: [] as IProduct[]
};

@Injectable({
  providedIn: 'root'
})
export class CompareService {
  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private toastrService: ToastrService
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    if (this.isBrowser) {
      state.compare_items = JSON.parse(localStorage.getItem('compare_products') || '[]');
    }
  }

  // Récupérer les produits
  public getCompareProducts() {
    return state.compare_items;
  }

  // Ajouter / retirer
  add_compare_product(payload: IProduct) {
    const isAdded = state.compare_items.findIndex((p: IProduct) => p.id === payload.id);

    if (isAdded !== -1) {
      state.compare_items = state.compare_items.filter((p: IProduct) => p.id !== payload.id);
      this.toastrService.error(`${payload.title} removed from compare`);
    } else {
      state.compare_items.push(payload);
      this.toastrService.success(`${payload.title} added to compare`);
    }

    if (this.isBrowser) {
      localStorage.setItem('compare_products', JSON.stringify(state.compare_items));
    }
  }

  // Supprimer
  removeCompare(payload: IProduct) {
    state.compare_items = state.compare_items.filter((p: IProduct) => p.id !== payload.id);
    this.toastrService.error(`${payload.title} removed from compare`);

    if (this.isBrowser) {
      localStorage.setItem('compare_products', JSON.stringify(state.compare_items));
    }
  }
}
