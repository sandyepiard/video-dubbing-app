import { Injectable, signal } from '@angular/core';
import { Dub, dubColors, DubPerson } from '../../types/dub.type';

@Injectable({
  providedIn: 'root',
})
export class DubService {
  private readonly dubs = signal<Dub[]>([
    { id: 1, dubbingPersonName: 'Alice', startTime: 0.5, endTime: 1.5, text: 'Hai, kore' },
    { id: 2, dubbingPersonName: 'Alice', startTime: 5.2, endTime: 7.2, text: 'Ashita, watakushi no tanjyobi na no' },
    { id: 3, dubbingPersonName: 'Alice', startTime: 7.6, endTime: 9.1, text: 'Motshiron, oyasutekudai imasu yo ne' },
    { id: 4, dubbingPersonName: 'Alice', startTime: 19, endTime: 19.8, text: 'idoi' },
    { id: 5, dubbingPersonName: 'Alice', startTime: 21, endTime: 23.5, text: 'Tesssst' },
    { id: 6, dubbingPersonName: 'Ken', startTime: 23, endTime: 24, text: 'Omae wa korosu' },
  ]);
  private readonly personsToDub = signal<DubPerson[]>([
    { name: 'Alice', color: dubColors.red },
    { name: 'Ken', color: dubColors.blue },
  ]);

  getDubs() {
    return this.dubs.asReadonly();
  }

  getPersonsToDub() {
    return this.personsToDub.asReadonly();
  }

  setPersonsToDub(persons: DubPerson[]): void {
    this.personsToDub.set(persons);
  }

  updateDubSegment(updatedDub: Dub): void {
    const currentDubs = this.dubs();
    const dubIndex = currentDubs.findIndex(dub => dub.id === updatedDub.id);
    if (dubIndex === -1) return;

    const newDubs = [...currentDubs];
    newDubs[dubIndex] = updatedDub;
    this.dubs.set(newDubs);
  }
}
