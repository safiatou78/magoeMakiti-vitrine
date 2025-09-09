import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderPageComponent } from '../../shared/header/header-page/header-page.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { NiceSelectComponent } from '../../shared/ui/nice-select/nice-select.component';

@Component({
  selector: 'app-profile',
  imports: [RouterLink, HeaderPageComponent,FooterComponent,NiceSelectComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
    public genderSelectOptions = [
    { value: 'male', text: 'Male' },
    { value: 'female', text: 'Female' },
    { value: 'others', text: 'Others' },
  ];

  changeHandler(selectedOption: { value: string; text: string }) {
    console.log('Selected option:', selectedOption);
  }
}
