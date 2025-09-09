import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogPostboxItemComponent } from './blog-postbox-item.component';

describe('BlogPostboxItemComponent', () => {
  let component: BlogPostboxItemComponent;
  let fixture: ComponentFixture<BlogPostboxItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogPostboxItemComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogPostboxItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
