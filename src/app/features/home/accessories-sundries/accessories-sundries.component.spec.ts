import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccessoriesSundriesComponent } from './accessories-sundries.component';

describe('AccessoriesSundriesComponent', () => {
  let component: AccessoriesSundriesComponent;
  let fixture: ComponentFixture<AccessoriesSundriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessoriesSundriesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AccessoriesSundriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
