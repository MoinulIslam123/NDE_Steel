import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Product {
  title: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-gt',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './gt.component.html',
  styleUrl: './gt.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GtComponent {
  readonly intro =
    'NDE Steel Structures Ltd has an in house full-fledged design team with significant exposure at home and abroad. To setup a PEB factory we made a market feasibility study and found that there is a huge demand of steel structures building at present in Bangladesh. Considering a complete solution of construction both RCC & steel we have finally decided to setup a Pre-Engineered Building (PEB) factory. Subsequently, in the beginning of the year 2015.';

  readonly products: Product[] = [
    {
      title: 'Industrial Building',
      image: 'assets/img/Industrial_Building_50.jpg',
      alt: 'Steel industrial building',
    },
    {
      title: 'Commercial Building',
      image:
        'assets/img/Shadhinata Stambha (Glass Tower)    at Suhrawardy Uddyan, Dhaka..png',
      alt: 'Shadhinata Stambha (Glass Tower) at Suhrawardy Uddyan, Dhaka',
    },
    {
      title: 'Bridge',
      image: 'assets/img/Bridge_50.jpg',
      alt: 'Steel bridge',
    },
    // Commented out in your original. Uncomment to show them again:
    // { title: 'Agricultural Building', image: 'assets/img/Agricultural_Building_50.jpg', alt: 'Agricultural building' },
    // { title: 'Public Building', image: 'assets/img/Public_Building_50.jpg', alt: 'Public building' },
    // { title: 'Infrastructure and Transportation', image: 'assets/img/Infrastructure_and_Transportation_50.jpg', alt: 'Infrastructure and transportation' },
  ];
}
