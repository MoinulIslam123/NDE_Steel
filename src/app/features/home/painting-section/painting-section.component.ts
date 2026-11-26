import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Spec {
  label: string;
  value: string;
}

@Component({
  selector: 'app-painting-section',
  standalone: true,
  templateUrl: './painting-section.component.html',
  styleUrl: './painting-section.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaintingSectionComponent {
  readonly title = 'GRACO PAINTING MACHINE';
  readonly image = 'assets/img/01.-GRACO-PAINTING-MACHINE-.jpg';

  readonly specs: Spec[] = [
    { label: 'Brand', value: 'Graco' },
    { label: 'Model', value: 'Xtreame 220cc' },
    { label: 'Country of Origin', value: 'USA' },
  ];
}
