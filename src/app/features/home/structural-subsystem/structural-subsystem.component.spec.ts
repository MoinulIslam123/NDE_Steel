import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructuralSubsystemComponent } from './structural-subsystem.component';

describe('StructuralSubsystemComponent', () => {
  let component: StructuralSubsystemComponent;
  let fixture: ComponentFixture<StructuralSubsystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralSubsystemComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StructuralSubsystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
