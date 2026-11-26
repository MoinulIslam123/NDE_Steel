import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupplyErectionComponent } from './supply-erection.component';

describe('SupplyErectionComponent', () => {
  let component: SupplyErectionComponent;
  let fixture: ComponentFixture<SupplyErectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupplyErectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SupplyErectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
