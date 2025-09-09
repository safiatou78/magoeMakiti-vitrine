import { Component, Input } from '@angular/core';
import { IBlogType } from '../../../../types/blog-type';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blog-item',
  imports: [RouterLink],
  templateUrl: './blog-item.component.html',
  styleUrl: './blog-item.component.scss'
})
export class BlogItemComponent {
  @Input() blog!: IBlogType
}
