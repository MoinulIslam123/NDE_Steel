import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-standard-framing',
  standalone: true,
  templateUrl: './standard-framing.component.html',
  styleUrl: './standard-framing.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StandardFramingComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly image = 'assets/img/Framing.jpg';
  readonly imageAlt =
    'Common primary framing systems for pre-engineered steel buildings';

  readonly text =
    'The most common primary systems are shown below. All shown are symmetrical about the ridge line. Framing systems about the ridge line and multi-span framing systems with unequal width modules are also possible, as symmetrical. In fact, practically any frame geometry is possible.';

  readonly terms: string[] = [
    'Symmetrical about the ridge line',
    'Multi-span framing',
    'Unequal width modules',
    'Any frame geometry',
  ];

  readonly zoomed = signal(false);

  openZoom(): void {
    this.zoomed.set(true);
  }

  @HostListener('document:keydown.escape')
  closeZoom(): void {
    this.zoomed.set(false);
  }

  // Scroll-triggered reveal. SSR-safe: content stays visible until the browser hydrates.
  ngAfterViewInit(): void {
    if (
      !isPlatformBrowser(this.platformId) ||
      !('IntersectionObserver' in window)
    )
      return;

    const targets =
      this.host.nativeElement.querySelectorAll<HTMLElement>('[data-reveal]');
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );

    targets.forEach((el) => {
      el.classList.add('reveal-init');
      this.observer!.observe(el);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
