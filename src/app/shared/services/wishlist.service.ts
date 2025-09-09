import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { IProduct } from '../types/product-type';
import { ToastrService } from 'ngx-toastr';

const state = { wishlists: [] as IProduct[] };

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private toastrService: ToastrService // Utiliser MockToastrService côté SSR
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      const stored = localStorage.getItem('wishlist_products');
      state.wishlists = stored ? JSON.parse(stored) : [];
    }
  }

  public getWishlistProducts(): IProduct[] { return state.wishlists; }

  add_wishlist_product(payload: IProduct) {
    const exists = state.wishlists.findIndex(p => p.id === payload.id);
    if (exists !== -1) {
      state.wishlists = state.wishlists.filter(p => p.id !== payload.id);
      if (this.isBrowser) this.toastrService.error(`${payload.title} removed from wishlist`);
    } else {
      state.wishlists.push(payload);
      if (this.isBrowser) this.toastrService.success(`${payload.title} added to wishlist`);
    }
    if (this.isBrowser) localStorage.setItem("wishlist_products", JSON.stringify(state.wishlists));
  }

  removeWishlist(payload: IProduct) {
    state.wishlists = state.wishlists.filter(p => p.id !== payload.id);
    if (this.isBrowser) this.toastrService.error(`${payload.title} removed from wishlist`);
    if (this.isBrowser) localStorage.setItem("wishlist_products", JSON.stringify(state.wishlists));
  }
}
