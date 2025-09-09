import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-breadcrumb-pages',
  imports: [RouterLink],
  templateUrl: './breadcrumb-pages.component.html',
  styleUrl: './breadcrumb-pages.component.scss'
})
export class BreadcrumbPagesComponent {
  @Input() title!: string;
  @Input() subtitle!: string;
  @Input() full_width: boolean = false;
  @Input() shop_1600: boolean = false;
}
