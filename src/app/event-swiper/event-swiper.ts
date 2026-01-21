import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Event {
  id: number;
  name: string;
  date: string;
  description: string;
  imageUrl: string;
}

@Component({
  selector: 'app-event-swiper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-swiper.html',
  styleUrl: './event-swiper.css',
})
export class EventSwiperComponent {
  translateX = 0;
  rotate = 0;

  events: Event[] = [
    {
      id: 1,
      name: 'Community Cleanup',
      date: '2026-02-10',
      description: 'Help us clean up the local park!',
      imageUrl: 'https://img.freepik.com/premium-photo/residents-coming-together-clean-up-their-neighborhood-picking-up-litter_1271419-1987.jpg?w=2000',
    },
    {
      id: 2,
      name: 'Game Night',
      date: '2026-02-15',
      description: 'Board games and good company.',
      imageUrl: 'https://twincitieskidsclub.com/wp-content/uploads/2020/02/AdobeStock_299345176-1024x683.jpeg',
    },
    {
      id: 3,
      name: 'Coding Workshop',
      date: '2026-02-20',
      description: 'Learn the basics of web development.',
      imageUrl: 'https://skoolofcode.us/wp-content/uploads/2022/11/Workshop.jpg',
    },
    {
      id: 4,
      name: 'Hiking Adventure',
      date: '2026-02-25',
      description: 'Explore scenic trails with our group.',
      imageUrl: 'https://img.freepik.com/premium-photo/small-group-young-backpacker-nature-hiking-trip-rainforest-mountain-adventure-travel-trip_257087-246.jpg?w=2000',
    },
  ];

  currentEvent: Event | undefined;

  constructor() {
    this.currentEvent = this.events[0];
  }

  onPanStart(event: any): void {
    event.preventDefault();
  }

  onPan(event: any): void {
    this.translateX = event.deltaX;
    this.rotate = this.translateX / 10;
  }

  onPanEnd(event: any): void {
    if (this.translateX > 100) {
      this.swipeRight();
    } else if (this.translateX < -100) {
      this.swipeLeft();
    } else {
      this.translateX = 0;
      this.rotate = 0;
    }
  }

  swipeRight(): void {
    if (this.currentEvent) {
      console.log(`Event "${this.currentEvent.name}" added to calendar!`);
      console.log(`Organizer notified for event "${this.currentEvent.name}".`);
      this.moveToNextEvent();
    }
  }

  swipeLeft(): void {
    if (this.currentEvent) {
      console.log(`Skipped event "${this.currentEvent.name}".`);
      this.moveToNextEvent();
    }
  }

  private moveToNextEvent(): void {
    this.translateX = 0;
    this.rotate = 0;
    const currentIndex = this.events.findIndex(event => event.id === this.currentEvent?.id);
    if (currentIndex > -1 && currentIndex < this.events.length - 1) {
      this.currentEvent = this.events[currentIndex + 1];
    } else {
      this.currentEvent = undefined; // No more events
      console.log('No more events to show!');
    }
  }
}
