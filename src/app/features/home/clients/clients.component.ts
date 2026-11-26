import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Client {
  name: string;
  logo: string;
}

@Component({
  selector: 'app-clients',
  standalone: true,
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClientsComponent {
  readonly clients: Client[] = [
    { name: 'ACI Group', logo: 'assets/img/ACI.png' },
    { name: 'Dhaka City Corporation', logo: 'assets/img/DNCC.png' },
    {
      name: 'Unilever Bangladesh Ltd.',
      logo: 'assets/img/Unilever-100x100.png',
    },
    { name: 'Bangladesh Air Force', logo: 'assets/img/BAFA-Logo2-100x100.png' },
    { name: 'DEKKO Group', logo: 'assets/img/dekko-100x100.png' },
    { name: 'Payra Port Authority (PPA)', logo: 'assets/img/PPA-100x100.png' },
    {
      name: 'Isolux Corsan',
      logo: 'assets/img/Isolux-Corsanlogo-100x100 (1).png',
    },
    { name: 'MAX Group', logo: 'assets/img/MAX-Logo-100x100.png' },
    { name: 'BKSP', logo: 'assets/img/BKSP-Logo-100x100.png' },
    {
      name: 'B&T Group',
      logo: 'assets/img/B-T-Group-logo-300x253-100x100.jpg',
    },
    { name: 'BUP', logo: 'assets/img/BUP-Logo-100x100.png' },
    { name: 'BSRM', logo: 'assets/img/bsrm_logo-100x100.jpg' },
    {
      name: 'Kushiara Power',
      logo: 'assets/img/Kushiara-Power-Logo-100x100.jpg',
    },
    { name: 'United Group', logo: 'assets/img/United-Group-Logo-100x100.png' },
    { name: 'Toma Group', logo: 'assets/img/toma-group-logo-100x100.jpg' },
  ];

  // Rendered twice for a seamless marquee loop
  readonly copies = [0, 1];
}
