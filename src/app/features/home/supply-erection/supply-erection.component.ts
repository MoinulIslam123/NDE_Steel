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

@Component({
  selector: 'app-supply-erection',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './supply-erection.component.html',
  styleUrl: './supply-erection.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupplyErectionComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly image1 = 'assets/img/supply2_50.jpg';
  readonly image1Alt =
    'NDE Steel Structures erection crew at work on a steel building';
  readonly image2 = 'assets/img/supply1_50.jpg';
  readonly image2Alt = 'Steel structure erection on site';

  readonly lead =
    'NDE Steel Structures Ltd team plans and safely executes the erection of every Projects on time and within budget.';

  readonly customers =
    'Our customers can count on the vast experience, capabilities and services of the team to efficiently erect their projects of any size and complexity.';

  readonly crew =
    'Our crew is well trained on safety standards and utilizes modern techniques and equipment in the industry.';

  readonly skilled =
    'Our highly skilled team of operating engineers and workers manage erection of Structural Steel or Pre-Engineered Building projects with the highest standards in the industry.';

  readonly record =
    'Proven track record is a force to reckon with when managing the logistical challenges of handling fast-track jobs, tight access and solving site limitation issues with unique erection plans. This is what stands NDESSL apart and truly makes any project Creation Simplified.';

  readonly strengths: string[] = [
    'On time',
    'Within budget',
    'Safety trained',
    'Modern techniques',
    'Modern equipment',
  ];

  readonly challenges: string[] = [
    'Fast-track jobs',
    'Tight access',
    'Site limitations',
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
