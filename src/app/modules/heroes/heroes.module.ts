import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';
import { HeroesComponent } from './heroes.component';
import { DetailsComponent } from './details/details.component';
import { HeroCardComponent } from 'src/app/shared/components/hero-card/hero-card.component';
import { RankNamePipe } from 'src/app/shared/pipes/rank-name.pipe';
import { AsyncPipe, CommonModule } from '@angular/common';
import { HeroService } from 'src/app/shared/services/hero.service';
import { SpinnerComponent } from 'src/app/shared/components/spinner/spinner.component';

const routes: Routes = [
  {
    path: '',
    component: HeroesComponent
  },
  {
    path: 'details/:id',
    component: DetailsComponent
  },
];

@NgModule({
  declarations: [DetailsComponent, HeroesComponent],
  imports: [
    HeroCardComponent,
    RankNamePipe,
    AsyncPipe,
    SpinnerComponent,
    CommonModule,
    RouterModule.forChild(routes),
  ],
  providers: [HeroService],
  exports: [RouterModule],
})
export class HeroesModule {}
