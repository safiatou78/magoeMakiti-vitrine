import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  imports: [],
  templateUrl: './back-to-top.component.html',
  styleUrl: './back-to-top.component.scss'
})
export class BackToTopComponent {
    showBackToTopBtn = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if(window.scrollY > 200){
      this.showBackToTopBtn = true;
    }
    else {
      this.showBackToTopBtn = false;
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
