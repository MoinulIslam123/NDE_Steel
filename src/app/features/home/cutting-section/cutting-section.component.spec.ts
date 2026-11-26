import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CuttingSectionComponent } from './cutting-section.component';

describe('CuttingSectionComponent', () => {
  let component: CuttingSectionComponent;
  let fixture: ComponentFixture<CuttingSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CuttingSectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CuttingSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
