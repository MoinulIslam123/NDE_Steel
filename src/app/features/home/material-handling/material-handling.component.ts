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
  selector: 'app-material-handling',
  standalone: true,
  templateUrl: './material-handling.component.html',
  styleUrl: './material-handling.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaterialHandlingComponent {
  readonly activeId = signal('jib-crane');

  readonly machines: Machine[] = [
    {
      id: 'jib-crane',
      tab: 'Jib Crane',
      title: 'JIB CRANE,2.5MT',
      image: 'assets/img/JIB-CRANE2.5MT-250x250.jpg',
      specs: [
        { label: 'Brand', value: 'Konecranes' },
        { label: 'Model', value: 'YS030H' },
        { label: 'Country of Origin', value: 'Taiwan' },
        { label: 'Lifting Capacity', value: '3 Ton' },
        { label: 'Lifting Height', value: '4 m' },
        { label: 'Hoisting Speed', value: '2.2m/min' },
        { label: 'Travel Speed', value: '12.5 m/min' },
        { label: 'Jib Length', value: '7 m' },
      ],
    },
    {
      id: 'track-trolley',
      tab: 'Track Trolley',
      title: 'TRACK TROLLEY',
      image: 'assets/img/TRACK-TROLLEY.png',
      specs: [
        { label: 'Country of Origin', value: 'China' },
        { label: 'Capacity', value: '1000 Kg' },
      ],
    },
    {
      id: 'over-head',
      tab: 'Over Head',
      title: 'Over Head Crane ,5MT',
      image: 'assets/img/OH-CRANE5MT.jpg',
      specs: [
        { label: 'Brand', value: 'Konecranes' },
        { label: 'Model', value: 'CXTS5t' },
        { label: 'Country of Origin', value: 'Finland' },
        { label: 'Span', value: '27.4m' },
        { label: 'Crane Capacity', value: '5000 kg' },
        { label: 'Lifting Height', value: '11.345 m' },
        { label: 'Hoisting Speed', value: '5/0.83m/min' },
        { label: 'Traversing Speed', value: '20/5 m/min' },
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
