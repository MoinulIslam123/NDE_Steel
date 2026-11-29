import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css',
})
export class AboutUsComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.initScrollReveal();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  initScrollReveal(): void {
    if (!('IntersectionObserver' in window)) {
      // very old browsers: show everything
      this.host.nativeElement
        .querySelectorAll('.reveal')
        .forEach((el) => el.classList.add('active'));
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    this.host.nativeElement
      .querySelectorAll('.reveal')
      .forEach((el) => this.observer!.observe(el));
  }

  initCounters(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.host.nativeElement
      .querySelectorAll<HTMLElement>('.counter')
      .forEach((counter) => {
        const target = Number(counter.getAttribute('data-target'));
        let count = 0;

        const update = () => {
          const increment = target / 80;

          if (count < target) {
            count += increment;
            counter.innerText = String(Math.ceil(count));
            requestAnimationFrame(update);
          } else {
            counter.innerText = target + '+';
          }
        };

        update();
      });
  }
}
