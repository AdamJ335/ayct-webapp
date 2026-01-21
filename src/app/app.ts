import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventSwiperComponent } from './event-swiper/event-swiper';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EventSwiperComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ayct-webapp');
}
