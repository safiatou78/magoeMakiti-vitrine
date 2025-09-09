import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginationTwoComponent } from './pagination-two.component';

describe('PaginationTwoComponent', () => {
  let component: PaginationTwoComponent;
  let fixture: ComponentFixture<PaginationTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationTwoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginationTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
