import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventSwiper } from './event-swiper';

describe('EventSwiper', () => {
  let component: EventSwiper;
  let fixture: ComponentFixture<EventSwiper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventSwiper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventSwiper);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
