import { Component } from '@angular/core';
import blogData from '../../../data/blog-data';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-sidebar',
  imports: [RouterLink, CommonModule],
  templateUrl: './blog-sidebar.component.html',
  styleUrl: './blog-sidebar.component.scss'
})
export class BlogSidebarComponent {
 public latest_blogs = blogData.slice(-3)
}
