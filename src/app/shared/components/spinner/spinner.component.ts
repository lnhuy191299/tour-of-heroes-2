import { Component, HostBinding, Input } from '@angular/core';

@Component({
  selector: 'app-spinner',
  template: '',
  styles: [
    `
      :host {
        border: 5px solid #3f51b5;
        border-bottom-color: transparent;
        border-radius: 50%;
        display: inline-block;
        box-sizing: border-box;
        animation: rotation 1s linear infinite;

        @keyframes rotation {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      }
    `,
  ],
  standalone: true,
})
export class SpinnerComponent {
  readonly #defaultSize = '24px';

  @Input() public size: string = this.#defaultSize;

  @HostBinding('style.width')
  get width(): string {
    return this.size || this.#defaultSize;
  }

  @HostBinding('style.height')
  get height(): string {
    return this.size || this.#defaultSize;
  }
}
