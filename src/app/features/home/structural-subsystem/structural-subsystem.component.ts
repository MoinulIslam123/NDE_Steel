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

interface SubSystem {
  title: string;
  image: string;
}

@Component({
  selector: 'app-structural-subsystem',
  standalone: true,
  templateUrl: './structural-subsystem.component.html',
  styleUrl: './structural-subsystem.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StructuralSubsystemComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly preview = signal<SubSystem | null>(null);

  readonly items: SubSystem[] = [
    { title: 'Facade with light concrete', image: 'assets/img/sss1.jpg' },
    { title: 'Mezzanine', image: 'assets/img/sss2.jpg' },
    { title: 'Staircases', image: 'assets/img/sss3.jpg' },
    { title: 'Cranes', image: 'assets/img/sss4.jpg' },
    { title: 'Industrial Partitions', image: 'assets/img/sss5.jpg' },
    { title: 'Parking', image: 'assets/img/sss6.jpg' },
    { title: 'Commercial Partitions', image: 'assets/img/sss7.jpg' },
    { title: 'Canopy', image: 'assets/img/sss8.jpg' },
    { title: 'Ceiling', image: 'assets/img/sss9.png' },
    { title: 'Overhead Bridge', image: 'assets/img/sss10.jpg' },
    { title: 'Overhead Canopy', image: 'assets/img/sss11.jpg' },
    { title: 'Container Loading', image: 'assets/img/sss12.jpg' },
  ];

  openPreview(p: SubSystem): void {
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
