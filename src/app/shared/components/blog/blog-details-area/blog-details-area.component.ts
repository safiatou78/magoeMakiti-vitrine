import { Component, Input } from '@angular/core';
import { BlogSidebarComponent } from '../blog-sidebar/blog-sidebar.component';
import { RouterLink } from '@angular/router';
import { IBlogType } from '../../../types/blog-type';
import { BlogReplyFormComponent } from '../../forms/blog-reply-form/blog-reply-form.component';

@Component({
  selector: 'app-blog-details-area',
  imports: [BlogSidebarComponent, RouterLink, BlogReplyFormComponent],
  templateUrl: './blog-details-area.component.html',
  styleUrl: './blog-details-area.component.scss'
})
export class BlogDetailsAreaComponent {
  @Input() blog!: IBlogType
}
