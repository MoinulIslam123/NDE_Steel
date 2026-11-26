import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Inject,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Slogan {
  first: string;
  rest: string;
}

interface Contact {
  label: string;
  numbers: string[];
}

interface Stat {
  label: string;
  value: string;
  unit: string;
}

@Component({
  selector: 'app-banner',
  standalone: true,
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BannerComponent implements AfterViewInit {
  @ViewChild('bannerVideo', { static: true })
  bannerVideo!: ElementRef<HTMLVideoElement>;

  readonly companyName = 'NDE Steel Structures Ltd.';

  readonly stats: Stat[] = [
    { label: 'Capacity', value: '50,000', unit: 'MT / year' },
    { label: 'Certified', value: 'ISO', unit: '9001' },
    { label: 'First', value: 'LEED', unit: 'registered' },
  ];

  readonly slogans: Slogan[] = [
    { first: 'E', rest: 'xcellence in Structural Steel Engineering.' },
    {
      first: 'H',
      rest: 'ighest production capacity (50,000 MT Yearly) in Bangladesh.',
    },
    {
      first: 'M',
      rest: 'ost experienced design team & highest quality control.',
    },
    { first: 'F', rest: 'irst LEED registered and ISO 9001 Certified.' },
  ];

  readonly contacts: Contact[] = [
    {
      label: 'Contact',
      numbers: ['01708804102', '01708140555', '01701205450'],
    },
    { label: 'Galvanize', numbers: ['01321150626'] },
  ];

  readonly primaryPhone = '01708804102';
  readonly galvanizePhone = '01321150626';

  // Rendered twice for a seamless marquee loop
  readonly copies = [0, 1];

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const video = this.bannerVideo.nativeElement;
    video.muted = true; // browsers only allow autoplay when muted
    video.play().catch(() => {});
  }
}
