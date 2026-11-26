import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-achievement',
  standalone: true,
  templateUrl: './achievement.component.html',
  styleUrl: './achievement.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AchievementComponent {
  readonly image = 'assets/img/achievement.png';
  readonly imageAlt = 'NDE Steel Structures Ltd. achievements';

  readonly zoomed = signal(false);

  openZoom(): void {
    this.zoomed.set(true);
  }

  @HostListener('document:keydown.escape')
  closeZoom(): void {
    this.zoomed.set(false);
  }
}
