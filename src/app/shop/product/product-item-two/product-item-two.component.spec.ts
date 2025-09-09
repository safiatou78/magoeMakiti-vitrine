import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductItemTwoComponent } from './product-item-two.component';

describe('ProductItemTwoComponent', () => {
  let component: ProductItemTwoComponent;
  let fixture: ComponentFixture<ProductItemTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductItemTwoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductItemTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
