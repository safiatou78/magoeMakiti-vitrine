import { Component } from '@angular/core';
import { BreadcrumbPagesComponent } from '../../shared/components/breadcrumb/breadcrumb-pages/breadcrumb-pages.component';
import { HeaderPageComponent } from '../../shared/header/header-page/header-page.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import coupon_data from '../../shared/data/coupon-data';
import { ICoupon } from '../../shared/types/coupon-type';
import { CommonModule } from '@angular/common';
import { CountdownTimerComponent } from '../../shared/components/countdown-timer/countdown-timer.component';

@Component({
  selector: 'app-coupon',
  imports: [BreadcrumbPagesComponent,HeaderPageComponent,FooterComponent, CommonModule,CountdownTimerComponent],
  templateUrl: './coupon.component.html',
  styleUrl: './coupon.component.scss'
})
export class CouponComponent {
    public coupons = coupon_data;

  isCouponActive(coupon: ICoupon): boolean {
    const currentTime = new Date().getTime();
    const couponEndTime = new Date(coupon.endTime).getTime();

    return currentTime > couponEndTime;
  }

  index: number | null = null;

  async copyCouponCode(couponCode: string, i: number) {

    try {
      await navigator.clipboard.writeText(couponCode);
      // Set the "Copied" message to true
      this.index = i;

      // Reset the "Copied" message after 3000 ms (3 seconds)
      setTimeout(() => {
        this.index = null;
      }, 3000);
    } catch (error) {
      console.error('Failed to copy: ', error);
    }
  }
}
