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

interface Accessory {
  title: string;
  image: string;
}

@Component({
  selector: 'app-accessories-sundries',
  standalone: true,
  templateUrl: './accessories-sundries.component.html',
  styleUrl: './accessories-sundries.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessoriesSundriesComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly preview = signal<Accessory | null>(null);

  readonly items: Accessory[] = [
    { title: 'Windows', image: 'assets/img/as2.jpg' },
    { title: 'Wall Light', image: 'assets/img/as3.jpg' },
    { title: 'Expanded Meta', image: 'assets/img/as4.jpg' },
    { title: 'Steel Grating', image: 'assets/img/as5.jpg' },
    { title: 'Louver', image: 'assets/img/as6.png' },
    { title: 'Valley Gutter', image: 'assets/img/as7.jpg' },
    { title: 'Roll-up Door', image: 'assets/img/as8.jpg' },
    { title: 'Hillside Washers', image: 'assets/img/as13.jpg' },
    { title: 'Eave Gutter', image: 'assets/img/as14.jpg' },
    { title: 'PVC Downspout', image: 'assets/img/as15.jpg' },
    { title: 'Fasteners', image: 'assets/img/as16.jpg' },
    { title: 'Skylight', image: 'assets/img/as9.jpg' },
    { title: 'Ridge Vent', image: 'assets/img/as10.jpg' },
    { title: 'Insulation', image: 'assets/img/as11.jpg' },
    { title: 'Personnel Door', image: 'assets/img/as12.jpg' },
  ];

  openPreview(p: Accessory): void {
    this.preview.set(p);
  }

  @HostListener('document:keydown.escape')
  closePreview(): void {
    this.preview.set(null);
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
