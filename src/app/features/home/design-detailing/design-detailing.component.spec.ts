import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesignDetailingComponent } from './design-detailing.component';

describe('DesignDetailingComponent', () => {
  let component: DesignDetailingComponent;
  let fixture: ComponentFixture<DesignDetailingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesignDetailingComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DesignDetailingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
