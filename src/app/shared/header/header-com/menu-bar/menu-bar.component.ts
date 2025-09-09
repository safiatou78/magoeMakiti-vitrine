import { menu_data } from '../../../data/menu-data';
import { Component } from '@angular/core';
import { IMenuItem } from '../../../types/menu-d-type';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu-bar',
  imports: [
    RouterLink,
    CommonModule
  ],
  templateUrl: './menu-bar.component.html',
  styleUrl: './menu-bar.component.scss'
})
export class MenuBarComponent {
  public menu_data:IMenuItem[] = menu_data

}
