import { Component } from '@angular/core';
import { HeaderPageComponent } from '../../shared/header/header-page/header-page.component';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-not-found',
  imports: [HeaderPageComponent,RouterLink,FooterComponent],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss'
})
export class NotFoundComponent {

}
