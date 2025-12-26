import { Injectable, signal } from '@angular/core';
import { Dub } from '../../types/dub.type';

@Injectable({
  providedIn: 'root',
})
export class DubService {
  private readonly dubs = signal<Dub[]>([
    { id: 1, startTime: 0.5, endTime: 1.5, text: 'Hai, kore' },
    { id: 2, startTime: 5.2, endTime: 7.2, text: 'Ashita, watakushi no tanjyobi na no' },
  ]);
  private readonly personsToDub = signal<string[]>(['Alice']);

  getDubs() {
    return this.dubs.asReadonly();
  }

  getPersonsToDub() {
    return this.personsToDub.asReadonly();
  }

  setPersonsToDub(persons: string[]): void {
    this.personsToDub.set(persons);
  }
}
