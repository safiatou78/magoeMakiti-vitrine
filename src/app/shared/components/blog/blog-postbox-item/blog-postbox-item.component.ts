import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import Swiper from 'swiper';
import { IBlogType } from '../../../types/blog-type';
import { DomSanitizer } from '@angular/platform-browser';
import { UtilsService } from '../../../services/utils.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-postbox-item',
  imports: [CommonModule, RouterLink],
  templateUrl: './blog-postbox-item.component.html',
  styleUrl: './blog-postbox-item.component.scss'
})
export class BlogPostboxItemComponent {
  @ViewChild('swiperContainer') swiperContainer!: ElementRef;
  public swiperInstance: Swiper | undefined;

  @Input() blog!: IBlogType;

  constructor(
    public utilsService: UtilsService,
    public sanitizer: DomSanitizer
  ) { };

  ngAfterViewInit() {
    if (this.swiperContainer) {
      this.swiperInstance = new Swiper(this.swiperContainer.nativeElement, {
        slidesPerView: 1,
        spaceBetween: 0,
        autoplay: {
          delay: 3000,
        },
      });
    }
  }
}
