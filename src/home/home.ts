import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  readonly isLetterOpen = signal(false);
  readonly anniversaryYear = new Date().getFullYear();
  readonly anniversaryCount = this.anniversaryYear - 2023;
  readonly anniversaryNumber = String(this.anniversaryCount).padStart(2, '0');
  readonly anniversaryOrdinal = this.toOrdinal(this.anniversaryCount);

  toggleLetter(): void {
    this.isLetterOpen.update((isOpen) => !isOpen);
  }

  private toOrdinal(value: number): string {
    const remainder = value % 100;
    const suffix = remainder >= 11 && remainder <= 13
      ? 'th'
      : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[value % 10] ?? 'th';

    return `${value}${suffix}`;
  }
}
