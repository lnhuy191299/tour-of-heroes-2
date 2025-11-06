import { Component } from '@angular/core';
import { DashboardModule } from "./dashboard.module";
import { HeroCardComponent } from "src/app/shared/components/hero-card/hero-card.component";

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  standalone: true,
  imports: [HeroCardComponent]
})
export class DashboardComponent {

}
