import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StandardFramingComponent } from './standard-framing.component';

describe('StandardFramingComponent', () => {
  let component: StandardFramingComponent;
  let fixture: ComponentFixture<StandardFramingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StandardFramingComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StandardFramingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
