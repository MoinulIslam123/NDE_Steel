import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  private readonly document = inject(DOCUMENT);

  readonly year = new Date().getFullYear();
  readonly teamName = 'Software & Technology team NDESSL';

  readonly phones = [
    { label: 'Contact', number: '01708804102' },
    { label: 'Galvanize', number: '01321150626' },
  ];

  // SSR-safe: defaultView is null on the server
  scrollToTop(): void {
    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
