import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-header-top-bar',
  imports: [CommonModule,RouterLink],
  templateUrl: './header-top-bar.component.html',
  styleUrl: './header-top-bar.component.scss'
})
export class HeaderTopBarComponent {
   public isActive: string = '';

  handleActive = (type: string) => {
    if (type === this.isActive) {
      this.isActive = '';
    } else {
      this.isActive = type;
    }
  };

}
