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

interface Step {
  title: string;
  text: string;
}

@Component({
  selector: 'app-surface-preparation',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './surface-preparation.component.html',
  styleUrl: './surface-preparation.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurfacePreparationComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly preview = signal<Photo | null>(null);

  readonly photos: Photo[] = [
    {
      src: 'assets/img/DSC01663-200x200.jpg',
      alt: 'Steel surface preparation at the NDESSL factory',
      caption: 'Surface preparation',
    },
    {
      src: 'assets/img/SHOT-BLASTING-MACHINE-8W-1.5x2.5-300x250.jpg',
      alt: 'Shot blasting machine',
      caption: 'Shot blasting machine',
    },
    {
      src: 'assets/img/Untitled-300x250.png',
      alt: 'Blast cleaned steel surface',
      caption: 'Blast cleaned steel',
    },
  ];

  readonly lead =
    'Surface preparation is the essential first stage treatment of a steel substrate before the application of any coating, and is generally accepted as being the most important factor affecting the total success of a corrosion protection system.\n\n' +
    'The performance of a coating is significantly influenced by its ability to adhere properly to the substrate material. Residual millscale on steel surfaces is an unsatisfactory base to apply modern, high performance protective coatings and is therefore removed by abrasive blast cleaning. Other surface contaminants on the rolled steel surface, such as oil and grease are also undesirable and must be removed before the blast cleaning process.\n\n' +
    'The surface preparation process not only cleans the steel, but also introduces a suitable profile to receive the protective coating.';
  readonly steps: Step[] = [
    {
      title: 'Remove oil and grease',
      text: 'Contaminants such as oil and grease are removed before the blast cleaning process.',
    },
    {
      title: 'Abrasive blast cleaning',
      text: 'Residual millscale is removed by abrasive blast cleaning.',
    },
    {
      title: 'Create the profile',
      text: 'A suitable profile is introduced to receive the protective coating.',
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
