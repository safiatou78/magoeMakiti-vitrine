import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-breadcrumb-blog',
  imports: [],
  templateUrl: './breadcrumb-blog.component.html',
  styleUrl: './breadcrumb-blog.component.scss'
})
export class BreadcrumbBlogComponent {
  @Input() title! : string;
  @Input() subtitle! : string;
}
