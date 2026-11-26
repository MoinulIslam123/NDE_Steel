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

interface Machine {
  title: string;
  capacity?: string;
  image: string;
}

@Component({
  selector: 'app-auxiliary-equipment',
  standalone: true,
  templateUrl: './auxiliary-equipment.component.html',
  styleUrl: './auxiliary-equipment.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuxiliaryEquipmentComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly machines: Machine[] = [
    {
      title: 'Man Lift',
      capacity: '300 kg',
      image: 'assets/img/460SJ-gallery-construction-250x250.jpg',
    },
    {
      title: 'Forklift',
      capacity: '3 Ton',
      image: 'assets/img/2014-Mitsubishi-FD70NM-Forklift-250x250 (1).png',
    },
    {
      title: 'Scissor Lift',
      capacity: '300 kg',
      image: 'assets/img/images-2.jpg',
    },
    {
      title: 'Hydra Mobile Crane',
      capacity: '16 Ton',
      image: 'assets/img/15092216_ESCORT_HYDRA-250x250.jpg',
    },
    {
      title: 'Lifting Clamp',
      capacity: '3-10 Ton',
      image:
        'assets/img/raptor-1-000kg-plb-standard-horizontal-plate-lifting-clamp-513-p-250x250.jpg',
    },
    {
      title: 'Weighing Machine',
      capacity: '100 Ton',
      image: 'assets/img/weigh-250x250.jpg',
    },
    {
      title: 'Magnetic Lifter',
      capacity: '3-5 Ton',
      image: 'assets/img/201371191930-250x250.jpg',
    },
    {
      title: 'Lifting Chain',
      capacity: '3 Ton',
      image: 'assets/img/Purple-two-leg-safety_large-250x250.jpg',
    },
    {
      title: 'Trolley',
      capacity: '10 Ton',
      image: 'assets/img/35-2-250x250.jpg',
    },
    {
      title: 'Circular Cutter',
      image: 'assets/img/dewalt_d28710v-250x250.jpg',
    },
    {
      title: 'Drilling Machine',
      image: 'assets/img/dewalt-drill-machine-250x250.jpeg',
    },
    { title: 'Grinder', image: 'assets/img/Grinder-7.jpg' },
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
