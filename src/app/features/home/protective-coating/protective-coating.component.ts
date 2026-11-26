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

interface Photo {
  src: string;
  alt: string;
  caption: string;
}

interface Layer {
  title: string;
  where: string;
  text: string;
  color: string; // Tailwind gradient classes
}

interface Stat {
  value: string;
  label: string;
}

interface Example {
  title: string;
  text: string;
}

@Component({
  selector: 'app-protective-coating',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './protective-coating.component.html',
  styleUrl: './protective-coating.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProtectiveCoatingComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly preview = signal<Photo | null>(null);

  readonly photos: Photo[] = [
    {
      src: 'assets/img/15507.tif.imagep-300x250.png',
      alt: 'Protective coating applied to steel',
      caption: 'Coating application',
    },
    {
      src: 'assets/img/SHOT-BLASTING-MACHINE-8W-1.5x2.5-300x250.jpg',
      alt: 'Shot blasting machine',
      caption: 'Shot blasting machine',
    },
    {
      src: 'assets/img/protective1.png',
      alt: 'Protective coating on a steel structure',
      caption: 'Protective coating',
    },
  ];

  readonly lead = 'Paint is the most commonly used material to protect steel.';

  readonly evolution =
    'Paint systems for steel structures have developed over the years to comply with industrial environmental legislation and in response to demands from bridge and building owners for improved durability performance. Previous five and six coat systems have been replaced by typically three coat alternatives, and the latest formulations have focussed on application in even fewer numbers of coats, but with increasing individual film thickness.';

  readonly examplesIntro =
    'Examples of this are epoxy and polyester glass flake coatings that are designed for high build thickness in one or two coat applications, and single coat high build elastomeric urethane coatings, up to 1000μm thick.';

  readonly examples: Example[] = [
    {
      title: 'Epoxy and polyester glass flake',
      text: 'Designed for high build thickness in one or two coat applications.',
    },
    {
      title: 'Elastomeric urethane',
      text: 'Single coat, high build, up to 1000μm thick.',
    },
  ];

  readonly stats: Stat[] = [
    { value: '5–6 → 3', label: 'Coats in a typical modern system' },
    { value: '1–2', label: 'Coats for the latest high build systems' },
    { value: '1000μm', label: 'Maximum thickness of a single urethane coat' },
  ];

  readonly specification =
    'Modern specifications usually comprise a sequential coating application of paints or alternatively paints applied over metal coatings to form a ‘duplex’ coating system. The protective paint systems usually consist of primer, undercoat(s) and finish coats.';

  readonly layersNote =
    'Each coating ‘layer’ in any protective system has a specific function, and the different types are applied in a particular sequence of primer followed by intermediate / build coats in the shop, and finally the finish or top coat either in the shop or on site.';

  // Listed top to bottom, as they appear on the finished surface
  readonly layers: Layer[] = [
    {
      title: 'Finish / top coat',
      where: 'In the shop or on site',
      text: 'The final layer applied to the system.',
      color: 'from-amber-400 to-amber-500',
    },
    {
      title: 'Intermediate / build coats',
      where: 'In the shop',
      text: 'Applied after the primer to build up the system.',
      color: 'from-sky-500 to-blue-600',
    },
    {
      title: 'Primer',
      where: 'In the shop',
      text: 'The first coat, applied before the build coats.',
      color: 'from-[#164270] to-[#0e2a47]',
    },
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
