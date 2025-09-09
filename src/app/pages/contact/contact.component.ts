import { Component } from '@angular/core';
import { HeaderPageComponent } from '../../shared/header/header-page/header-page.component';
import { ContactFormComponent } from '../../shared/components/forms/contact-form/contact-form.component';
import { FooterComponent } from '../../shared/footer/footer.component';

@Component({
  selector: 'app-contact',
  imports: [HeaderPageComponent,ContactFormComponent,FooterComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {

}
