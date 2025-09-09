import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElectronicOfferProductsComponent } from './electronic-offer-products.component';

describe('ElectronicOfferProductsComponent', () => {
  let component: ElectronicOfferProductsComponent;
  let fixture: ComponentFixture<ElectronicOfferProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElectronicOfferProductsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElectronicOfferProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
