import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import Swiper from 'swiper';
import { EffectFade, Pagination } from 'swiper/modules';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './hero-banner.component.html',
  styleUrls: ['./hero-banner.component.scss'] // ⚠️ styleUrl → styleUrls
})
export class HeroBannerComponent implements AfterViewInit {

  @ViewChild('swiperContainer') swiperContainer!: ElementRef;
  public swiperInstance: Swiper | undefined;
  public swiperIndex: number = 0;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  public HomeSliderData = [
    {
      id: 1,
      pre_title: { text: "À partir de", price: 274 },
      title: "Le meilleur tablette Collection 2023",
      subtitle: {
        text_1: "Exclusive offre ",
        percent: 35,
        text_2: "cette semaine",
      },
      img: "/assets/img/slider/slider-img-1.png",
      green_bg: true,
    },
    {
      id: 2,
      pre_title: { text: "À partir de", price: 999 },
      title: "Le meilleur note book collection 2025",
      subtitle: {
        text_1: "Exclusive offre ",
        percent: 10,
        text_2: "cette semaine",
      },
      img: "/assets/img/slider/slider-img-2.png",
      green_bg: true,
    },
    {
      id: 3,
      pre_title: { text: "À partir de", price: 999 },
      title: "Le meilleur noteBoock collection 2023",
      subtitle: {
        text_1: "Exclusive offre ",
        percent: 10,
        text_2: "cette semaine",
      },
      img: "/assets/img/slider/slider-img-3.png",
      is_light: true,
    },
  ];

  ngAfterViewInit() {
    // ✅ Vérifie si on est dans le navigateur avant de lancer Swiper
    if (isPlatformBrowser(this.platformId) && this.swiperContainer) {
      this.swiperInstance = new Swiper('.tp-slider-active', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: false,
        effect: 'fade',
        modules: [EffectFade, Pagination],
        pagination: {
          el: ".tp-slider-dot",
          clickable: true
        },
        on: {
          slideChange: () => {
            this.swiperIndex = this.swiperInstance?.realIndex || 0;
          }
        }
      });
    }
  }
}
