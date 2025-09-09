import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElectronicTrendingProductsComponent } from './electronic-trending-products.component';

describe('ElectronicTrendingProductsComponent', () => {
  let component: ElectronicTrendingProductsComponent;
  let fixture: ComponentFixture<ElectronicTrendingProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElectronicTrendingProductsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElectronicTrendingProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
