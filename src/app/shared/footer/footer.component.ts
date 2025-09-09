import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { SocialLinksComponent } from '../social-links/social-links.component';

@Component({
  selector: 'app-footer',
  imports: [CommonModule,SocialLinksComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  @Input () style_2 : Boolean = false;
  @Input () primary_style : Boolean = false;
  @Input () style_3 : Boolean = false;

  getYear () {
    return new Date().getFullYear();
  }
}
