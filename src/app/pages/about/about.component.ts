import { Component, Inject, PLATFORM_ID } from '@angular/core';
import Swiper from 'swiper';

import { HeaderPageComponent } from '../../shared/header/header-page/header-page.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { EffectFade, Navigation } from 'swiper/modules';


@Component({
  selector: 'app-about',
  imports: [HeaderPageComponent, FooterComponent, CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

  // history slider data
 slider_data = [
  {
    title: "About our <br> Online Store",
    subtitle_1:
      "At our eCommerce site, we are passionate about providing our customers with the best possible shopping experience. From our extensive product selection to our exceptional customer service, we are committed to exceeding your expectations.",
    subtitle_2:
      "So start browsing today and find the perfect products to suit your needs!",
    img: "/assets/img/history/history-1.jpg",
    thumb_text: "Welcome to our <br> Shofy eCommerce Theme",
    year: 2016,
  },
  {
    title: "About our <br> Online Store",
    subtitle_1:
      "At our eCommerce site, we are passionate about providing our customers with the best possible shopping experience. From our extensive product selection to our exceptional customer service, we are committed to exceeding your expectations.",
    subtitle_2:
      "So start browsing today and find the perfect products to suit your needs!",
    img: "/assets/img/history/history-2.jpg",
    thumb_text: "Welcome to our <br> Shofy eCommerce Theme",
    year: 2017,
  },
  {
    title: "About our <br> Online Store",
    subtitle_1:
      "At our eCommerce site, we are passionate about providing our customers with the best possible shopping experience. From our extensive product selection to our exceptional customer service, we are committed to exceeding your expectations.",
    subtitle_2:
      "So start browsing today and find the perfect products to suit your needs!",
    img: "/assets/img/history/history-1.jpg",
    thumb_text: "Welcome to our <br> Shofy eCommerce Theme",
    year: 2018,
  },
  {
    title: "About our <br> Online Store",
    subtitle_1:
      "At our eCommerce site, we are passionate about providing our customers with the best possible shopping experience. From our extensive product selection to our exceptional customer service, we are committed to exceeding your expectations.",
    subtitle_2:
      "So start browsing today and find the perfect products to suit your needs!",
    img: "/assets/img/history/history-2.jpg",
    thumb_text: "Welcome to our <br> Shofy eCommerce Theme",
    year: 2019,
  },
];

// history slider nav data
 slider_nav_data = [2016, 2017, 2018, 2019];
 swiperInstance!: Swiper;
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}
    activeIndex: number = 0;
  // Méthode pour naviguer vers une année
  goToYear(index: number) {
    if (this.swiperInstance) {
      this.swiperInstance.slideTo(index);
    }
  }
  ngAfterViewInit() {
   if (isPlatformBrowser(this.platformId)) {
    const thumbs = new Swiper(".tp-history-nav-active", {
      spaceBetween: 220,
      slidesPerView: 4,
      freeMode: true,
      watchSlidesProgress: true,
      modules: [Navigation],
    });

    this.swiperInstance = new Swiper(".tp-history-slider-active", {
      slidesPerView: 1,
      spaceBetween: 0,
      effect: 'fade',
      modules: [EffectFade, Navigation],
      navigation: {
       
      },
      thumbs: {
        swiper: thumbs,
      },
       on: {
          slideChange: () => {
            this.activeIndex = this.swiperInstance.activeIndex;
          }
        }
    });
   }
  }


}
