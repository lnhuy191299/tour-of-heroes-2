import { CommonModule } from '@angular/common';
import {
  Component,
  ContentChild,
  ElementRef,
  Input,
  TemplateRef,
} from '@angular/core';

@Component({
  selector: 'app-hero-card',
  templateUrl: './hero-card.component.html',
  styleUrls: ['./hero-card.component.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class HeroCardComponent {
  @Input({ required: true }) public id!: string | number;
  @Input() public name: string = '';
  @Input() public description: string = '';
  @Input() public power: number | null | undefined;
  @Input() public alterEgo: string = '';
  @Input() public rank: string = '';

  @ContentChild(TemplateRef<unknown>)
  protected readonly content: TemplateRef<unknown> | undefined;
}
