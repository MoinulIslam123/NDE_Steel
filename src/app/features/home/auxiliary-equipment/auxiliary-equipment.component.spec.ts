import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuxiliaryEquipmentComponent } from './auxiliary-equipment.component';

describe('AuxiliaryEquipmentComponent', () => {
  let component: AuxiliaryEquipmentComponent;
  let fixture: ComponentFixture<AuxiliaryEquipmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuxiliaryEquipmentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AuxiliaryEquipmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
