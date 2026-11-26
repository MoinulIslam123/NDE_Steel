import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Equipment {
  title: string;
  image: string;
  link?: string; // no link = no Read More button
}

@Component({
  selector: 'app-equipments',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './equipments.component.html',
  styleUrl: './equipments.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EquipmentsComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly items: Equipment[] = [
    {
      title: 'Cutting',
      image: 'assets/img/Cutting.jpg',
      link: '/cutting-section',
    },
    {
      title: 'Drilling',
      image: 'assets/img/3D-CNC-Beam-Drilling-Line1.jpg',
      link: '/drilling-section',
    },
    { title: 'Fabrication', image: 'assets/img/Fabrication2_50.jpg' },
    { title: 'Forming', image: 'assets/img/Forming_50.jpg' },
    {
      title: 'Painting',
      image: 'assets/img/01.-GRACO-PAINTING-MACHINE-1-250x250.jpg',
      link: '/painting-section',
    },
    {
      title: 'Shot Blasting',
      image: 'assets/img/Shot Blasting.jpg',
      link: '/shot-blasting-section',
    },
    {
      title: 'Auxiliary EQP',
      image: 'assets/img/2014-Mitsubishi-FD70NM-Forklift-250x250.png',
      link: '/auxiliary-equipment',
    },
    {
      title: 'Material Handling',
      image: 'assets/img/Material Handling.png',
      link: '/material-handling',
    },
  ];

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
