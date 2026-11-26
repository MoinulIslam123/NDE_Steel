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
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Fact {
  label: string;
  value: string;
  icon: string;
}

@Component({
  selector: 'app-factory-capacity',
  standalone: true,
  templateUrl: './factory-capacity.component.html',
  styleUrl: './factory-capacity.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FactoryCapacityComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly sanitizer = inject(DomSanitizer);
  private observer?: IntersectionObserver;

  readonly facts: Fact[] = [
    {
      label: 'Manufacturing Capacity',
      value: 'Above 50,000 MT/Annum',
      icon: 'assets/img/skills.png',
    },
    {
      label: 'Manpower',
      value: 'Above 1000 Including Engineers',
      icon: 'assets/img/construction-worker.png',
    },
    {
      label: 'Manufacturing Floor Size',
      value: '61,657 sqm',
      icon: 'assets/img/claw.png',
    },
    {
      label: 'Dormitory',
      value: 'Facility for 500 Employee',
      icon: 'assets/img/dormitory.png',
    },
    {
      label: 'Electricity',
      value: '3300KVA Backup generator',
      icon: 'assets/img/flash.png',
    },
    {
      label: 'Water Harvesting',
      value: '388 sqm',
      icon: 'assets/img/blood-drop.png',
    },
    {
      label: 'Internet',
      value: 'Broadband Internet Connection',
      icon: 'assets/img/internet.png',
    },
    {
      label: 'Electricity',
      value: '3000KVA REB line',
      icon: 'assets/img/flash.png',
    },
  ];

  // Angular blocks iframe URLs unless they are marked as trusted.
  // This is a fixed string in your code, not user input.
  readonly mapUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6591.67174142885!2d90.35181639011768!3d24.31217584271066!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x373e4ae7682f20c0!2sNDE%20Steel%20Structures%20Ltd.%20%3B%20Factory!5e1!3m2!1sen!2sbd!4v1646558645214!5m2!1sen!2sbd',
    );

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
