import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FactoryCapacityComponent } from './factory-capacity.component';

describe('FactoryCapacityComponent', () => {
  let component: FactoryCapacityComponent;
  let fixture: ComponentFixture<FactoryCapacityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FactoryCapacityComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FactoryCapacityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
