import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutNdeComponent } from './about-nde.component';

describe('AboutNdeComponent', () => {
  let component: AboutNdeComponent;
  let fixture: ComponentFixture<AboutNdeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutNdeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AboutNdeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
