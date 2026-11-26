import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { DOCUMENT, NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavChild {
  label: string;
  link: string;
}

interface NavItem {
  label: string;
  link?: string;
  children?: NavChild[];
  mega?: boolean;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly logo = 'assets/img/NDESSL Logo PNG.png';

  readonly companyInfo = {
    phone: '01708804102',
    email: 'info@ndesteel.com', // TODO: put your real email here
  };

  readonly scrolled = signal(false);
  readonly progress = signal(0); // 0 → 1
  readonly mobileOpen = signal(false);
  readonly openGroup = signal<string | null>(null); // mobile accordion
  readonly desktopGroup = signal<string | null>(null); // desktop dropdown

  readonly items: NavItem[] = [
    { label: 'Home', link: '/home' },
    {
      label: 'About Us',
      children: [
        { label: 'Management Team', link: '/management-team' },
        { label: 'Achievements', link: '/achievement' },
        { label: 'Why PEB?', link: '/why-peb' },
        { label: 'NDE Steel Structures Ltd.', link: '/about-nde' },
        { label: 'Code of Conduct', link: '/code-of-conduct' },
      ],
    },
    {
      label: 'Projects',
      children: [
        { label: 'Current Projects', link: '/current-projects' },
        { label: 'Completed Projects', link: '/completed-projects' },
      ],
    },
    {
      label: 'Services',
      children: [
        { label: 'Design & Detailing', link: '/design-detailing' },
        { label: 'Fabrication', link: '/fabrication' },
        { label: 'Supply & Erection', link: '/supply-erection' },
        { label: 'Surface Preparation', link: '/surface-preparation' },
        { label: 'Protective Coating', link: '/protective-coating' },
      ],
    },
    {
      label: 'Factory',
      children: [
        { label: 'Factory Capacity', link: '/factory-capacity' },
        { label: 'Equipments', link: '/equipments' },
        { label: 'Quality Assurance', link: '/quality-assurance' },
      ],
    },
    {
      label: 'Products',
      mega: true,
      children: [
        { label: 'Pre-engineered Building', link: '/pre-engineered' },
        { label: 'Roofing & Wall Panel', link: '/roofing-wall' },
        {
          label: 'Standard Framing System',
          link: '/standard-framing',
        },
        {
          label: 'Structural Sub-System',
          link: '/structural-subsystem',
        },
        {
          label: 'Accessories & Sundries',
          link: '/accessories-sundries',
        },
      ],
    },
  ];

  ngOnInit(): void {
    this.onScroll();
  }

  ngOnDestroy(): void {
    this.lockScroll(false);
  }

  // SSR-safe: window/document are only touched in the browser
  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const doc = this.document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    this.scrolled.set(window.scrollY > 24);
    this.progress.set(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
  }

  @HostListener('window:resize')
  onResize(): void {
    if (isPlatformBrowser(this.platformId) && window.innerWidth >= 1024)
      this.closeMenu();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  // Click anywhere outside the navbar closes the desktop dropdown
  @HostListener('document:click', ['$event'])
  onDocumentClick(e: MouseEvent): void {
    if (!this.host.nativeElement.contains(e.target as Node)) {
      this.closeDesktop();
    }
  }

  // ---------- Desktop dropdown ----------
  // Mouse hover opens/closes; touch devices use tap (click) to toggle.
  onHover(label: string, e: PointerEvent): void {
    if (e.pointerType === 'mouse') this.desktopGroup.set(label);
  }

  onLeave(e: PointerEvent): void {
    if (e.pointerType === 'mouse') this.desktopGroup.set(null);
  }

  toggleDesktop(label: string): void {
    this.desktopGroup.update((current) => (current === label ? null : label));
  }

  closeDesktop(): void {
    this.desktopGroup.set(null);
  }

  // ---------- Mobile menu ----------
  toggleMobile(): void {
    this.mobileOpen.update((v) => !v);
    this.lockScroll(this.mobileOpen());
    if (!this.mobileOpen()) this.openGroup.set(null);
  }

  toggleGroup(label: string): void {
    this.openGroup.update((current) => (current === label ? null : label));
  }

  closeMenu(): void {
    this.mobileOpen.set(false);
    this.openGroup.set(null);
    this.desktopGroup.set(null);
    this.lockScroll(false);
  }

  private lockScroll(lock: boolean): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.document.body.style.overflow = lock ? 'hidden' : '';
  }
}
