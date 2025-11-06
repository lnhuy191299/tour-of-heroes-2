import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeroCardComponent } from 'src/app/shared/components/hero-card/hero-card.component';

const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./dashboard.component').then((c) => c.DashboardComponent),
  },
];

@NgModule({
  declarations: [],
  imports: [HeroCardComponent, RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardModule {}
