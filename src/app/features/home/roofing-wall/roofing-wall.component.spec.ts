import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoofingWallComponent } from './roofing-wall.component';

describe('RoofingWallComponent', () => {
  let component: RoofingWallComponent;
  let fixture: ComponentFixture<RoofingWallComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoofingWallComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RoofingWallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
