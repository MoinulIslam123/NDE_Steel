import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Advantage {
  title: string;
  text: string;
}

interface Photo {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-why-peb',
  standalone: true,
  templateUrl: './why-peb.component.html',
  styleUrl: './why-peb.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyPebComponent {
  readonly advantages: Advantage[] = [
    {
      title: 'Reduced Construction Time',
      text: 'It can reduce total construction time on a project by at least 50% of conventional construction time. This will allow faster occupancy and earlier realization of revenue.',
    },
    {
      title: 'Design',
      text: 'Since PEB’s are mainly form of standard sections and connections, the design time has been significantly reduced. Specialized computer analysis and design programs optimizes material requirement.',
    },
    {
      title: 'Lower Cost',
      text: 'Due to the systems approach, there is a significant saving in design, manufacturing and site erection cost. The structural elements are shaped to follow the stress diagram of the member, thus reducing weight, cost and load to foundations.',
    },
    {
      title: 'Foundations',
      text: 'PEB are about 30% lighter than the conventional steel structures. Hence, the foundations are of simple design, easy to construct and lighter weights.',
    },
    {
      title: 'Quality Control',
      text: 'As buildings are being manufactured completely in the factory under controlled conditions, the quality is assured.',
    },
    {
      title: 'Erection',
      text: 'Since all the connections of the different components are standard, the erection time is faster than the conventional time.',
    },
    {
      title: 'Flexibility of Expansion',
      text: 'Buildings can be easily expanded in length by adding additional bays. Also, expansion in width and height is possible by pre-designing for future expansion.',
    },
    {
      title: 'Large Clear Spans',
      text: 'Buildings can be supplied to around 90M clear spans.',
    },
  ];

  readonly photos: Photo[] = [
    {
      src: 'assets/img/Power house, workshop, fuel treatment plant, water treatment plant for Hosaf Power.jpg',
      alt: 'Power house, workshop, fuel and water treatment plant for Hosaf Power',
    },
    {
      src: 'assets/img/Construction of 1XMultipurpose Complex incl ancillary works for SI&T at Jalalabad Cantt..jpg',
      alt: 'Multipurpose complex with ancillary works for SI&T at Jalalabad Cantt.',
    },
    {
      src: 'assets/img/Pipe Rack for Unilever.jpg',
      alt: 'Pipe rack for Unilever',
    },
  ];
}
