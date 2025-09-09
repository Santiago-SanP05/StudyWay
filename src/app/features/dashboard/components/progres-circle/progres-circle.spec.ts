import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgresCircle } from './progres-circle';

describe('ProgresCircle', () => {
  let component: ProgresCircle;
  let fixture: ComponentFixture<ProgresCircle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgresCircle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgresCircle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
