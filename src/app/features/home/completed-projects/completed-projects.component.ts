import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  signal,
} from '@angular/core';

interface Project {
  title: string;
  text: string;
  image: string;
}

interface Category {
  id: string;
  label: string;
  projects: Project[];
}

@Component({
  selector: 'app-completed-projects',
  standalone: true,
  templateUrl: './completed-projects.component.html',
  styleUrl: './completed-projects.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompletedProjectsComponent {
  readonly activeId = signal('industrial');
  readonly preview = signal<Project | null>(null);

  readonly categories: Category[] = [
    {
      id: 'industrial',
      label: 'Industrial Structures',
      projects: [
        {
          title: 'NDE Steel Structures Ltd. Factory, Bhaluka',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Main Building, Ancillary Building at NDE Steel Structures Ltd. Factory, Bhaluka, Mymensing.',
          image: 'assets/img/BLK-03.10-6-200x200.jpg',
        },
        {
          title: 'Dekko Garments Building at Gazipur',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Main Building, storage and road of Dekko Garments at Sreepur, Gazipur',
          image: 'assets/img/dekko-100x100.png',
        },
        {
          title: 'Utility Building of ACI Limited',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Utility Building of ACI Limited at Narayanganj.',
          image: 'assets/img/ACI-Utility-Building-200x200.jpg',
        },
        {
          title: 'Unilever Pipe Rack of PC Building',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Unilever PC Building Pipe Rack at Kalurghat, Chittagong.',
          image: 'assets/img/UPR-3-200x200.jpg',
        },
        {
          title: 'PAYRA Port Warehouse Building at Kalapara, Patuakhali',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Warehouse at PAYRA Port at Kalapara, Patuakhali',
          image: 'assets/img/Payra-Port03.2017-200x200.jpg',
        },
        {
          title: 'Jobaida Karim Jute Mill',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Steel Structure of Karim Group Jute Mill at Faridpur.',
          image: 'assets/img/Karim-Jute-Mill-1-200x200.jpg',
        },
        {
          title: 'Zakir Enterprise De-watering Plant',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Pre-engineered Steel Building (De-watering Plant) at Savar, Dhaka.',
          image: 'assets/img/received_304879559970092-200x200.jpeg',
        },
        {
          title: 'BSRM Roof sheet Replacement Work',
          text: 'Supply, Delivery & Installation of Roof sheet Replacement of BSRM at KEW, Chittagong',
          image: 'assets/img/received_513958885684403-200x200.jpeg',
        },
        {
          title:
            'Atrimk Skylight & Steel Bridge of IPCO Developments Bangladesh Ltd.',
          text: 'Structural Steel Design, Supply & Erection of Finished Components of Atrimk Skylight & Steel Bridge of IPCO Developments Bangladesh Ltd.',
          image: 'assets/img/IPCO-1-200x200.jpeg',
        },
      ],
    },
    {
      id: 'non-industrial',
      label: 'Non-Industrial Structures',
      projects: [
        {
          title: 'Bangladesh Air Force Academy Gymnasium',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Gymnasium with 3 Storied Office & Gallery',
          image: 'assets/img/BAFA-Gymnasium-200x200.png',
        },
        {
          title: 'BUP Cafeteria Building',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Cafeteria Building of Bangladesh University of Professional at Dhaka',
          image: 'assets/img/BUP-1-200x200.jpg',
        },
        {
          title: 'Indoor Swimming Pool of Bangladesh Naval Academy',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Indoor Swimming Pool Of Bangladesh Naval Academy at Patenga, Chittagong.',
          image: 'assets/img/BNS-1-200x200.jpg',
        },
        {
          title: 'Indoor Stadium, BKSP',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Multisport Indoor Stadium of BKSP at Hemayetpur, Savar, Dhaka.',
          image: 'assets/img/BKSP-1-200x200.jpg',
        },
        {
          title: 'Emergency Warehouse Building',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Warehouse Building of S.M Construction at different location of Dhaka.',
          image: 'assets/img/smw-1-200x200.jpg',
        },
        {
          title: 'United International University Gallery',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of United International University Gallery at Satarkul, Badda.',
          image: 'assets/img/UIU-1-200x200.jpg',
        },
      ],
    },
    {
      id: 'power-plant',
      label: 'Power Plant',
      projects: [
        {
          title: 'Warehouse and site office at Bibiyana Power Plant',
          text: 'Structural Steel Design, Supply, Fabrication & Erection One storied Warehouse Building at Bibiyan Power Plant at Hobigonj.',
          image: 'assets/img/Bibiyana-Steel-200x200.jpg',
        },
        {
          title: 'Kushiara Power Plant STG Building',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of STG Building Structure at Kushiara Power Plant',
          image: 'assets/img/Kushiara-Power-Logo-100x100.jpg',
        },
        {
          title: 'Pipe Rack of Kushiara Power Plant',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Pipe Rack Steel Structure at Kushiara Power Plant',
          image: 'assets/img/Kushiara-PP-21-200x200.jpg',
        },
        {
          title: 'United Mymensigh Power Plant Engine Hall',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Steel Structure Engine Hall of United Mymensingh Power Plant at Jamalpur.',
          image: 'assets/img/UPL-1-200x200.jpg',
        },
        {
          title: 'United Mymensigh Power Plant Radiator, Stack & Turbine Hall',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of Radiator, Stack, Turbine Hall of United Mymensingh Power Plant at Jamalpur.',
          image:
            'assets/img/2ae88a90-3d8a-4bca-ba2e-ba6ed21fbabb-original-200x200.jpeg',
        },
        {
          title: 'STG Building Roof Sheeting of Kushiara Power Plant.',
          text: 'Supply, Fabrication, Transportation & fixing of Roof Sheeting for STG Building at Kushiara Power Company Ltd.',
          image: 'assets/img/Kushiara-PP-21-200x200.jpg',
        },
      ],
    },
    {
      id: 'bridges',
      label: 'Bridges & Flyovers',
      projects: [
        {
          title: 'Gopalganj, Pabna Railway Steel Bridges under Toma Group',
          text: 'Structural Steel Design, Supply, Fabrication & Erection of 2 Nos. Railway Bridges at Gopalganj-Kashiani and Pabna-Dhalarchar Railway Track',
          image: 'assets/img/Pabna-Bridge-1-200x200.jpg',
        },
        {
          title: 'Flyover at Muradpur 2 No. Gate & GEC Junction.',
          text: 'Structural Steel Design, Manufacturer, Fabrication, Transportation & Erection of CDA Flyover Project of Max.',
          image: 'assets/img/CDA-3-200x200.jpg',
        },
      ],
    },
  ];

  readonly active = computed(
    () =>
      this.categories.find((c) => c.id === this.activeId()) ??
      this.categories[0],
  );

  select(id: string): void {
    this.activeId.set(id);
  }

  openPreview(p: Project): void {
    this.preview.set(p);
  }

  @HostListener('document:keydown.escape')
  closePreview(): void {
    this.preview.set(null);
  }
}
