import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElectronicBlogAreaComponent } from './electronic-blog-area.component';

describe('ElectronicBlogAreaComponent', () => {
  let component: ElectronicBlogAreaComponent;
  let fixture: ComponentFixture<ElectronicBlogAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElectronicBlogAreaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElectronicBlogAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
