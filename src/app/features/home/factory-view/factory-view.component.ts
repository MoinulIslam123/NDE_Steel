import { ChangeDetectionStrategy, Component } from '@angular/core';

interface FactoryVideo {
  title: string;
  src: string;
}

@Component({
  selector: 'app-factory-view',
  standalone: true,
  templateUrl: './factory-view.component.html',
  styleUrl: './factory-view.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FactoryViewComponent {
  readonly videos: FactoryVideo[] = [
    {
      title: 'Audio Visual',
      src: 'assets/img/video/NDE LONG ___Audio visual.mp4',
    },
    { title: 'Slide Show', src: 'assets/img/video/STILL SLIDE SHOW.mp4' },
    {
      title: 'Short AV of NDESSL',
      src: 'assets/img/video/Short AV of NDESSL.mp4',
    },
  ];
}
