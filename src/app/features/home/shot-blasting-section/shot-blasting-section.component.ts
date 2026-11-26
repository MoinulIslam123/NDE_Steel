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
  selector: 'app-shot-blasting-section',
  standalone: true,
  templateUrl: './shot-blasting-section.component.html',
  styleUrl: './shot-blasting-section.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShotBlastingSectionComponent {
  readonly activeId = signal('shot-blasting-1');

  readonly machines: Machine[] = [
    {
      id: 'shot-blasting-1',
      tab: 'Shot Blasting 1',
      title: 'SHOT BLASTING MACHINE 8W GCQ1220',
      image: 'assets/img/SHOT-BLASTING-MACHINE-8W-GCQ1220-.jpg',
      specs: [
        { label: 'Model', value: '8W GCQ1220' },
        { label: 'Country of Origin', value: 'China' },
        {
          label: 'Size of Workpiece (Width x Height)',
          value: '1200 X 2000 mm',
        },
        { label: 'Workpiece Length (Max)', value: '15000 mm' },
        { label: 'Shot Blasting Device Quantity', value: '8 Sets' },
        { label: 'Shot Blasting Recycling System Ability', value: '120 T/h' },
      ],
    },
    {
      id: 'shot-blasting-2',
      tab: 'Shot Blasting 2',
      title: 'SHOT BLASTING MACHINE 8W-1.5x2.5',
      image: 'assets/img/SHOT-BLASTING-MACHINE-8W-1.5x2.5.jpg',
      specs: [
        { label: 'Model', value: '8W-1.5x2.5' },
        { label: 'Country of Origin', value: 'India' },
        { label: 'Maximum Beam Size', value: '1500 mm' },
        { label: 'Maximum Plate Width', value: '2500 mm' },
        { label: 'Maximum Plate Length', value: '12000 mm' },
        { label: 'Blast Wheels', value: '8 Pieces' },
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
