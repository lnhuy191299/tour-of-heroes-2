import { Component, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import {
  BehaviorSubject,
  catchError,
  combineLatest,
  debounceTime,
  EMPTY,
  finalize,
  Observable,
  startWith,
  switchMap,
  tap,
} from 'rxjs';
import { Hero } from 'src/app/shared/models/hero.model';
import { OptionItem } from 'src/app/shared/models/option-item.model';
import { HeroService } from 'src/app/shared/services/hero.service';
import { GlobalDataStore } from 'src/app/stores/global-data.store';

@Component({
  selector: 'app-heroes',
  templateUrl: './heroes.component.html',
  styleUrls: ['./heroes.component.scss'],
})
export class HeroesComponent {
  readonly #loadData$ = new BehaviorSubject<void>(undefined);
  readonly #searchTerm$ = new BehaviorSubject<string>('');

  protected readonly heroes$ = new BehaviorSubject<Hero[]>([]);
  protected readonly rankOptions$: Observable<OptionItem[]>;
  protected readonly isLoading$ = new BehaviorSubject<boolean>(false);

  public constructor(
    private service: HeroService,
    private globalDataStore: GlobalDataStore,
    private router: Router,
    private destroyRef: DestroyRef
  ) {
    this.rankOptions$ = globalDataStore.rankOption$;
  }

  public ngOnInit(): void {
    this.#setupGetHeroes();
  }

  protected goToDetails(hero?: Hero): void {
    this.router.navigateByUrl(`/heroes/details/${hero?.id || ''}`);
  }

  protected deleteHero(hero: Hero): void {
    this.isLoading$.next(true);
    this.service.deleteHero(hero.id).subscribe({
      next: () => {
        console.log(`Deleted hero ${hero.name} successfully`);
        this.#loadData$.next();
      },
      error: () => {
        console.error('Failed to delete hero');
      },
    });
  }

  protected onSearchInput(input: string): void {
    this.#searchTerm$.next(input);
  }

  #setupGetHeroes(): void {
    const search$ = this.#searchTerm$.pipe(
      debounceTime(300),
      startWith(this.#searchTerm$.value)
    );
    combineLatest([this.#loadData$, search$])
      .pipe(
        tap(() => this.isLoading$.next(true)),
        switchMap(([_, searchTerm]) =>
          this.service.getHeroes(searchTerm).pipe(
            catchError(() => EMPTY),
            finalize(() => this.isLoading$.next(false))
          )
        ),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe({
        next: (response) => {
          this.heroes$.next(response);
        },
        error: () => {
          console.error('Failed to get heroes');
        },
      });
  }
}
