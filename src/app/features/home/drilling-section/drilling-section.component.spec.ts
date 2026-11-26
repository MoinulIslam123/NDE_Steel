import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrillingSectionComponent } from './drilling-section.component';

describe('DrillingSectionComponent', () => {
  let component: DrillingSectionComponent;
  let fixture: ComponentFixture<DrillingSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrillingSectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DrillingSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
