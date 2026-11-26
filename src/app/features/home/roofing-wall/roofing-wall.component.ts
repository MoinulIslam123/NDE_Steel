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

interface Photo {
  src: string;
  alt: string;
  caption: string;
}

@Component({
  selector: 'app-roofing-wall',
  standalone: true,
  templateUrl: './roofing-wall.component.html',
  styleUrl: './roofing-wall.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoofingWallComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly preview = signal<Photo | null>(null);

  readonly banner = 'assets/img/21-1920x250.jpg';
  readonly bannerAlt = 'Roofing and wall panel cladding';

  readonly photos: Photo[] = [
    {
      src: 'assets/img/Roof-Panel22-400x310.jpg',
      alt: 'Roof panel',
      caption: 'Roof panel',
    },
    {
      src: 'assets/img/4624327305-400x350.jpg',
      alt: 'Wall panel cladding',
      caption: 'Wall panel',
    },
  ];

  readonly scope =
    'We specialise in high performance plastisol coated steel profiled sheet cladding, mill and paint finish aluminium including standing seam systems, profiled and flat composite panel cladding, and fibre cement sheeting, together with various combinations of thermal and acoustic insulation and lining systems to achieve any given specification.';

  readonly extended =
    'Our scope is often extended to include steelwork, ventilation, permanent access and safety equipment, and in some cases even doors and windows, in order to provide a more extensive package.';

  readonly extras: string[] = [
    'Steelwork',
    'Ventilation',
    'Access and safety equipment',
    'Doors and windows',
  ];

  readonly endToEnd =
    'We understand all aspects of commercial roofing and can offer clients an end-to-end service — from design and budgeting advice right through to the handover and maintenance of your new facilities.';

  readonly track =
    'Our organisation has a proven track record of delivering high-quality projects in a safe and efficient manner. We pride ourselves on working closely with all parties — customers, building owners and suppliers — to make sure the project runs smoothly, every step of the way.';

  readonly suppliers =
    'At Cladding & Roofing, we enjoy a close association with the industry’s leading suppliers. Our specialties are:';

  readonly specialties: string[] = [
    'Insulated panels',
    'Standing seam systems',
    'Metal deck roofing',
  ];

  openPreview(p: Photo): void {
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
