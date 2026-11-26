import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreEngineeredComponent } from './pre-engineered.component';

describe('PreEngineeredComponent', () => {
  let component: PreEngineeredComponent;
  let fixture: ComponentFixture<PreEngineeredComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreEngineeredComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PreEngineeredComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
