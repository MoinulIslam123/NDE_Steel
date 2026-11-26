import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurfacePreparationComponent } from './surface-preparation.component';

describe('SurfacePreparationComponent', () => {
  let component: SurfacePreparationComponent;
  let fixture: ComponentFixture<SurfacePreparationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurfacePreparationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SurfacePreparationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
