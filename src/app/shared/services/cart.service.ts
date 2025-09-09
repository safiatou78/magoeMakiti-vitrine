import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { IProduct } from '../types/product-type';
import { ToastrService } from 'ngx-toastr';

const state = { cart_products: [] as IProduct[] };

@Injectable({ providedIn: 'root' })
export class CartService {
  public orderQuantity = 1;
  public isCartOpen = false;
  private isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private toastrService: ToastrService, // Utiliser MockToastrService côté SSR
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    if (this.isBrowser) {
      const stored = localStorage.getItem('cart_products');
      state.cart_products = stored ? JSON.parse(stored) : [];
    }
  }

  public getCartProducts(): IProduct[] { return state.cart_products; }

  handleOpenCartSidebar() { this.isCartOpen = !this.isCartOpen; }

  addCartProduct(payload: IProduct) {
    const exists = state.cart_products.some(p => p.id === payload.id);
    if (payload.status === 'out-of-stock' || payload.quantity === 0) {
      if (this.isBrowser) this.toastrService.error(`Out of stock ${payload.title}`);
    } else if (!exists) {
      state.cart_products.push({ ...payload, orderQuantity: 1 });
      if (this.isBrowser) this.toastrService.success(`${payload.title} added to cart`);
    } else {
      state.cart_products.forEach(item => {
        if (item.id === payload.id && item.orderQuantity) {
          if (item.quantity >= item.orderQuantity + this.orderQuantity) {
            item.orderQuantity += this.orderQuantity;
            if (this.isBrowser) this.toastrService.success(`${this.orderQuantity} ${item.title} added`);
          } else if (this.isBrowser) {
            this.toastrService.warning(`No more quantity available for this product!`);
          }
        }
      });
    }

    if (this.isBrowser) localStorage.setItem("cart_products", JSON.stringify(state.cart_products));
  }

  totalPriceQuantity() {
    return state.cart_products.reduce((acc, item) => {
      const qty = item.orderQuantity ?? 0;
      const price = item.discount ? (item.price * (100 - item.discount)) / 100 : item.price;
      acc.total += price * qty;
      acc.quantity += qty;
      return acc;
    }, { total: 0, quantity: 0 });
  }

  increment() { return this.orderQuantity += 1; }
  decrement() { return this.orderQuantity > 1 ? this.orderQuantity - 1 : 1; }

  quantityDecrement(payload: IProduct) {
    state.cart_products.forEach(item => {
      if (item.id === payload.id && item.orderQuantity && item.orderQuantity > 1) {
        item.orderQuantity -= 1;
        if (this.isBrowser) this.toastrService.info(`Decrement Quantity For ${item.title}`);
      }
    });
    if (this.isBrowser) localStorage.setItem("cart_products", JSON.stringify(state.cart_products));
  }

  removeCartProduct(payload: IProduct) {
    state.cart_products = state.cart_products.filter(p => p.id !== payload.id);
    if (this.isBrowser) this.toastrService.error(`${payload.title} removed from cart`);
    if (this.isBrowser) localStorage.setItem("cart_products", JSON.stringify(state.cart_products));
  }

  clear_cart() {
    const confirmMsg = this.isBrowser ? window.confirm("Delete all cart items?") : false;
    if (confirmMsg) state.cart_products = [];
    if (this.isBrowser) localStorage.setItem("cart_products", JSON.stringify(state.cart_products));
  }

  initialOrderQuantity() { this.orderQuantity = 1; }
}
