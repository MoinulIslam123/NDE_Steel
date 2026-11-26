import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaintingSectionComponent } from './painting-section.component';

describe('PaintingSectionComponent', () => {
  let component: PaintingSectionComponent;
  let fixture: ComponentFixture<PaintingSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaintingSectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PaintingSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
