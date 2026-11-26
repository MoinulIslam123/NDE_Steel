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
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-portfolio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-portfolio.component.html',
  styleUrl: './product-portfolio.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductPortfolioComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly image = 'assets/img/product-portfolio.jpg';
  readonly imageAlt = 'NDE Steel Structures product portfolio';

  readonly zoomed = signal(false);

  openZoom(): void {
    this.zoomed.set(true);
  }

  @HostListener('document:keydown.escape')
  closeZoom(): void {
    this.zoomed.set(false);
  }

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
