import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FactoryViewComponent } from './factory-view.component';

describe('FactoryViewComponent', () => {
  let component: FactoryViewComponent;
  let fixture: ComponentFixture<FactoryViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FactoryViewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FactoryViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
