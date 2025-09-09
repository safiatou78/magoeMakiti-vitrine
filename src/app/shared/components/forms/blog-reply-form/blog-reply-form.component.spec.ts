import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlogReplyFormComponent } from './blog-reply-form.component';

describe('BlogReplyFormComponent', () => {
  let component: BlogReplyFormComponent;
  let fixture: ComponentFixture<BlogReplyFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogReplyFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogReplyFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
