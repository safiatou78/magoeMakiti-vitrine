import { Component } from '@angular/core';
import { IBlogType } from '../../../shared/types/blog-type';
import { ActivatedRoute, Router } from '@angular/router';
import blogData from '../../../shared/data/blog-data';
import { CommonModule } from '@angular/common';
import { HeaderPageComponent } from '../../../shared/header/header-page/header-page.component';
import { FooterComponent } from '../../../shared/footer/footer.component';
import { BlogDetailsAreaComponent } from '../../../shared/components/blog/blog-details-area/blog-details-area.component';

@Component({
  selector: 'app-blog-details',
  imports: [CommonModule,HeaderPageComponent,FooterComponent,BlogDetailsAreaComponent],
  templateUrl: './blog-details.component.html',
  styleUrl: './blog-details.component.scss'
})
export class BlogDetailsComponent {
  public blog: IBlogType | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const blogId = this.route.snapshot.paramMap.get('id');
    if (blogId) {
      this.blog = blogData.find(b => b.id === Number(blogId))
    }
    else {
      this.router.navigate(['/404']);
    }
  }
}
