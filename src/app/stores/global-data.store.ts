import { Injectable } from '@angular/core';
import { BehaviorSubject, timer } from 'rxjs';
import { OptionItem } from '../shared/models/option-item.model';

@Injectable({
  providedIn: 'root',
})
export class GlobalDataStore {
  readonly #rankOptions$ = new BehaviorSubject<OptionItem[]>([]);

  public readonly rankOption$ = this.#rankOptions$.asObservable();

  public constructor() {
    this.#getRanks();
  }

  #getRanks(): void {
    timer(1000).subscribe({
      next: () => {
        this.#rankOptions$.next([
          {
            label: 'Rookie',
            value: 1,
          },
          {
            label: 'Experienced',
            value: 2,
          },
          {
            label: 'Elite',
            value: 3,
          },
          {
            label: 'Legendary',
            value: 4,
          },
        ]);
      },
    });
  }
}
