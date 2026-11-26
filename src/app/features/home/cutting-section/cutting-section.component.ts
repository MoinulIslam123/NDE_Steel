import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';

interface Spec {
  label: string;
  value: string;
}

interface Machine {
  id: string;
  tab: string;
  title: string;
  image: string;
  specs: Spec[];
}

@Component({
  selector: 'app-cutting-section',
  standalone: true,
  templateUrl: './cutting-section.component.html',
  styleUrl: './cutting-section.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CuttingSectionComponent {
  readonly activeId = signal('iron-worker');

  readonly machines: Machine[] = [
    {
      id: 'iron-worker',
      tab: 'Iron Worker',
      title: 'HYDRA CROP GEKA 110S',
      image: 'assets/img/HYDRA-CROP-GEKA-110S-500x500.jpg',
      specs: [
        { label: 'Brand', value: 'GEKA' },
        { label: 'Model', value: '110S' },
        { label: 'Country of Origin', value: 'Spain' },
        { label: 'Capacity', value: '1100 KN/110 Ton' },
        { label: 'Punching Capacity', value: 'Ø 40 x 30 mm or ø 34x34 mm.' },
        { label: 'Flats Cutting Station', value: '600x15mm or 400x20 mm' },
        { label: 'Angle Cutting at 90 Deg', value: '152x152x13 mm' },
        { label: 'Angle Cutting at 45 Deg', value: '70x70x7 mm' },
      ],
    },
    {
      id: 'edge-milling',
      tab: 'Edge Milling',
      title: 'Edge Milling Machine XBJ-12',
      image: 'assets/img/Edge-milling-3-1024x575.jpg',
      specs: [
        { label: 'Model', value: 'XBJ-12' },
        { label: 'Country of Origin', value: 'China' },
        { label: 'Plate Thickness', value: '5 - 50 mm' },
        { label: 'Milling Depth', value: '5m' },
        { label: 'Milling Length', value: '12m' },
        { label: 'Angle Cutting at 90 Deg', value: '152x152x13 mm' },
        { label: 'Angle Cutting at 45 Deg', value: '70x70x7 mm' },
      ],
    },
    {
      id: 'cnc-profile',
      tab: 'CND Profile',
      title: 'CNC PROFILE GS Zll-4000',
      image: 'assets/img/CNC-Profile-cutting-1024x575.jpg',
      specs: [
        { label: 'Model', value: 'GS Zll-4000' },
        { label: 'Country of Origin', value: 'China' },
        { label: 'Effective cutting width', value: '3300 mm' },
        { label: 'Effective cutting Length', value: '12500 mm' },
        { label: 'Linear Single Torch', value: '9 groups' },
        { label: 'CNC Flame Torch', value: '2 groups' },
        { label: 'Cutting Thickness', value: '6 100 mm' },
      ],
    },
    {
      id: 'gas-cutting',
      tab: 'Gas Cutting',
      title: 'FLAME GAS CUTTER HK-12 MAX-ll',
      image: 'assets/img/FLAME-GAS-CUTTER-HK-12-MAX-ll1.png',
      specs: [
        { label: 'Model', value: 'HK-12 MAX-ll' },
        { label: 'Country of Origin', value: 'China' },
        { label: 'Cutting Range', value: '6100 mm' },
        { label: 'Diameter of cutting circle', value: '1010 – 1260 mm' },
        { label: 'Thickness of Steel Plate', value: '6 – 100 mm' },
      ],
    },
    {
      id: 'plasma-cutting',
      tab: 'Plasma Cutting',
      title: 'Plasma Cutting Machine ADOP 3000 12000',
      image: 'assets/img/ADOP-3000-120001.jpg',
      specs: [
        { label: 'Brand', value: 'AKYAPAK' },
        { label: 'Model', value: 'ADOP 3000 12000' },
        { label: 'Country of Origin', value: 'Turkey' },
        { label: 'Plate Length', value: '500 – 12050 mm' },
        { label: 'Plate Width', value: '200 - 3050 mm' },
        { label: 'Plate Thickness', value: '6- 100 mm' },
        { label: 'Threading Capacity', value: '12 m' },
        { label: 'Plasma Capacity', value: '600 mm' },
      ],
    },
    {
      id: 'cut-to-length',
      tab: 'Cut to Length',
      title: 'CUT TO LENGTH KJH25-16x2200',
      image: 'assets/img/CUT-TO-LENGTH-KJH25-16x22001-1024x544.png',
      specs: [
        { label: 'Brand', value: 'King Jime' },
        { label: 'Model', value: 'KJH25-16x2200' },
        { label: 'Country of Origin', value: 'China' },
        { label: 'Max cutting sheet length', value: '12000 mm' },
        { label: 'Thickness range', value: '4 – 20 mm' },
        { label: 'Max Coil Width', value: '2200 mm' },
        { label: 'Threading Capacity', value: '12 m' },
        { label: 'Plasma Capacity', value: '600 mm' },
      ],
    },
    {
      id: 'share-machine',
      tab: 'Share Machine',
      title: 'SHARE MACHINE AHGN 6016',
      image: 'assets/img/01.-SHARE-MACHINE-AHGN-6016.jpg',
      specs: [
        { label: 'Brand', value: 'Inanlar' },
        { label: 'Model', value: 'AHGM 6016' },
        { label: 'Country of Origin', value: 'Turkey' },
        { label: 'Cutting Length', value: '6100 mm' },
        { label: 'Cutting Capacity (Thickness)', value: '16 mm' },
      ],
    },
  ];

  readonly active = computed(
    () =>
      this.machines.find((m) => m.id === this.activeId()) ?? this.machines[0],
  );

  select(id: string): void {
    this.activeId.set(id);
  }
}
