import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlabFrontComponent } from './slab-front.component';

describe('SlabFrontComponent', () => {
  let component: SlabFrontComponent;
  let fixture: ComponentFixture<SlabFrontComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SlabFrontComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SlabFrontComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
