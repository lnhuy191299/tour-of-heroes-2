import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { AppComponent } from './app.component';
import { PageHeaderComponent } from './shared/components/page-header/page-header.component';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { HeroesModule } from './modules/heroes/heroes.module';
import { InMemoryDataService } from './shared/services/in-memory-data.service';
import { HeroService } from './shared/services/hero.service';
import { SpinnerComponent } from './shared/components/spinner/spinner.component';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    DashboardModule,
    HeroesModule,
    PageHeaderComponent,
    HttpClientModule,
    HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService, {
      dataEncapsulation: false,
    })
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
