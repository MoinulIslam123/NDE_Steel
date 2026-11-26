import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShotBlastingSectionComponent } from './shot-blasting-section.component';

describe('ShotBlastingSectionComponent', () => {
  let component: ShotBlastingSectionComponent;
  let fixture: ComponentFixture<ShotBlastingSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShotBlastingSectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ShotBlastingSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
