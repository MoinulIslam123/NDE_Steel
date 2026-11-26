import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhyPebComponent } from './why-peb.component';

describe('WhyPebComponent', () => {
  let component: WhyPebComponent;
  let fixture: ComponentFixture<WhyPebComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhyPebComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WhyPebComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
