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
  selector: 'app-quality-assurance',
  standalone: true,
  templateUrl: './quality-assurance.component.html',
  styleUrl: './quality-assurance.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QualityAssuranceComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly preview = signal<Photo | null>(null);

  readonly photos: Photo[] = [
    {
      src: 'assets/img/index.jpg',
      alt: 'Quality assurance at the NDESSL factory',
      caption: 'Quality assurance',
    },
    {
      src: 'assets/img/weldding-test-300x250.jpg',
      alt: 'Welding test',
      caption: 'Welding test',
    },
    {
      src: 'assets/img/Untitled-300x250.png',
      alt: 'Quality check on steel',
      caption: 'Quality check',
    },
    {
      src: 'assets/img/DSC01663-200x200.jpg',
      alt: 'Quality check at the factory',
      caption: 'Factory check',
    },
    {
      src: 'assets/img/DSC01680-250x200.jpg',
      alt: 'Quality inspection at the factory',
      caption: 'Factory inspection',
    },
    {
      src: 'assets/img/DSC01692-250x200.jpg',
      alt: 'Quality control at the factory',
      caption: 'Quality control',
    },
  ];

  readonly paragraphs: string[] = [
    'We stand strongly on quality is the hall mark of NDESSL. Since the inception of NDE there has been a continuous effort to pursue the highest quality in the Pre engineered steel building industry. Our effort materialized in the award of Leed certification from INNOWELL.',
    'A separate Quality Department with functions under the top management at the factory is dedicated to undertake quality check at every level of stages from entry to delivery to site. This quality check is carried out throughout the period of fabrication until completion of delivery thus ensuring that only those material that qualify the stringent quality tests of NDESSL Quality Department are delivered to the client. This ensures a product of the finest quality and the difference is evident when compared. QA&QC department is strictly maintain the ITP,WPS sated by client or NDESSL standard.',
    'We use of Prime Quality product and no product from Ship Breaking Material or Non Standard Product that is not in accordance with the latest international code is used by NDESSL. All materials are imported from a variety of countries that includes Australia, Japan, China, India, Korea, Vietnam, etc. The imported plates are subjected to quality test before fabrication under the supervision of the QA&QC Department of NDESSL at the Factory end.',
    'Similarly every item needed for the valuable client is imported from time tested suppliers of world class material be it Bolts, Self Drilling Screws, Insulation, Sky Lights or even the Welding Consumables. In fact every accessory that goes with the building is selected so as to endure the test of time and ensure that the NDESSL Quality stands out in every aspect.',
  ];

  readonly terms: string[] = [
    'Leed certification',
    'ITP',
    'WPS',
    'Prime quality',
  ];
  readonly countries: string[] = [
    'Australia',
    'Japan',
    'China',
    'India',
    'Korea',
    'Vietnam',
  ];
  readonly items: string[] = [
    'Bolts',
    'Self Drilling Screws',
    'Insulation',
    'Sky Lights',
    'Welding Consumables',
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
