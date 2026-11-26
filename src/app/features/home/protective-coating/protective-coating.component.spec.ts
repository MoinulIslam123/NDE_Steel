import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProtectiveCoatingComponent } from './protective-coating.component';

describe('ProtectiveCoatingComponent', () => {
  let component: ProtectiveCoatingComponent;
  let fixture: ComponentFixture<ProtectiveCoatingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProtectiveCoatingComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProtectiveCoatingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
