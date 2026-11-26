import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Milestone {
  year: string;
  title: string;
  text: string;
}

interface Photo {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-about-nde',
  standalone: true,
  imports: [],
  templateUrl: './about-nde.component.html',
  styleUrl: './about-nde.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutNdeComponent {
  readonly companyName = 'NDE Steel Structures Ltd.';

  readonly milestones: Milestone[] = [
    {
      year: '1981',
      title: 'The Development Engineers',
      text: 'NDE started its journey on 14th February 1981 as a partnership firm named "The Development Engineers".',
    },
    {
      year: '1982',
      title: 'National Development Engineers Ltd.',
      text: 'From 13th March 1982 it was renamed National Development Engineers Ltd., a private limited company, to make a significant contribution to the construction sector of the country.',
    },
    {
      year: '2015',
      title: 'PEB factory',
      text: 'After a market feasibility study, the Pre-Engineered Building (PEB) factory was set up at the beginning of 2015.',
    },
  ];

  readonly intro =
    'NDE Steel Structures Ltd is the sister concern of National Development Engineers Ltd. (NDE).';

  readonly peb =
    'NDE Steel Structures Ltd has an in house full-fledged design team with significant exposure at home and abroad. To setup a PEB factory we made a market feasibility study and found that there is a huge demand of steel structures building at present in Bangladesh. Considering a complete solution of construction both RCC & steel we have finally decided to setup a Pre-Engineered Building (PEB) factory.';

  readonly tower =
    'Now NDE Steel Structures Ltd has started a new Tower Fabrication Factory, since our country have a huge demand of steel structure transmission towers whose main authority is PGCB. But in Bangladesh have no sufficient tower factory, as a result we depend on foreign countries. Considering upcoming demand & to contribute Bangladesh development, NDE Steel take decision to start Tower/Steel structure business.';

  readonly photos: Photo[] = [
    { src: 'assets/img/stadium1.png', alt: 'Stadium steel structure' },
    {
      src: 'assets/img/Factory & Ancillary Structures for NDESSL (Bhaluka, Mymensingh).png',
      alt: 'Factory and ancillary structures for NDESSL, Bhaluka, Mymensingh',
    },
    { src: 'assets/img/bsmrn.jpg', alt: 'Steel structure project' },
  ];
}
