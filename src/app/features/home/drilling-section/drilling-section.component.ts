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
  selector: 'app-drilling-section',
  standalone: true,
  templateUrl: './drilling-section.component.html',
  styleUrl: './drilling-section.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrillingSectionComponent {
  readonly activeId = signal('flange-drilling');

  readonly machines: Machine[] = [
    {
      id: 'flange-drilling',
      tab: 'Flange Drilling',
      title: 'AFD 10 CNC Flange Drilling Machine',
      image: 'assets/img/AFD-10-CNC-Flange-Drilling-Machine..jpg',
      specs: [
        { label: 'Brand', value: 'AKYAPAK' },
        { label: 'Model', value: 'AFD 10' },
        { label: 'Country of Origin', value: 'Turkey' },
        { label: 'Drilling Capacity', value: '6mm – 80mm' },
        { label: 'Maximum Plate Size', value: '1500 x 1000 x 64 mm' },
        { label: 'Minimum Plate Size', value: '200 x 80 x 80 mm' },
      ],
    },
    {
      id: 'beam-drilling',
      tab: 'Beam Drilling',
      title: '3ADM 1200 CNC Beam Drilling Line',
      image: 'assets/img/3D-CNC-Beam-Drilling-Line1.jpg',
      specs: [
        { label: 'Brand', value: 'AKYAPAK' },
        { label: 'Model', value: '3ADM 1200' },
        { label: 'Country of Origin', value: 'Turkey' },
        { label: 'Drill Diameter', value: '10-40 mm' },
        { label: 'Beam height (max/min)', value: '500 / 80 mm' },
        {
          label: 'Capacity for Angle',
          value: '80x80x8 mm (min), 250x250x28 mm (max)',
        },
        {
          label: 'Capacity for U Channel',
          value: '80x45x6 mm (min), 250x250x28 mm (max)',
        },
      ],
    },
    {
      id: 'cnc-drill',
      tab: 'CNC Drill',
      title: 'CNC Drill ZK5550(B)',
      image: 'assets/img/CNC-Drill1-846x1024.jpg',
      specs: [
        { label: 'Brand', value: 'Hualian' },
        { label: 'Model', value: 'ZK5550' },
        { label: 'Country of Origin', value: 'China' },
        { label: 'Maximum Depth of Plate', value: '100 mm' },
        { label: 'Single Piece Plate Size', value: '2000 x 1500 mm' },
        { label: 'Two Piece Plate Size', value: '1500 x 1000 mm' },
        { label: 'Maximum Drilling Diameter', value: '50 mm' },
      ],
    },
    {
      id: 'punching',
      tab: 'Punching',
      title: 'PAXY 1000X500 + PUMA 220 Punching Machine',
      image: 'assets/img/PAXY-1000X500-PUMA-220.png',
      specs: [
        { label: 'Brand', value: 'GEKA' },
        { label: 'Model', value: 'PAXY 1000X500 + PUMA 220' },
        { label: 'Country of Origin', value: 'Spain' },
        { label: 'Maximum Sheet Dimension', value: '1000 x 500 mm' },
        { label: 'Thickness of Metal Plate', value: '4-40 mm' },
        { label: 'Maximum Hole Diameter', value: '40 mm' },
        { label: 'Diameter Thorough Thickness', value: '40 x 40 mm' },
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
