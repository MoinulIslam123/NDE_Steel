import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-why-choose',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './why-choose.component.html',
  styleUrl: './why-choose.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhyChooseComponent {
  readonly projects = {
    count: '3520',
    title: 'complete projects',
    text: 'Structural Steel Design, Supply, Fabrication & Erection of Main Building, Ancillary Building at NDE Steel Structures Ltd. Factory, Bhaluka, Mymensing.',
    image:
      'assets/img/Construction of Gate at Entry Point of Bangabandhu Shaikh Mujib Shilponogor of Mirsarai Economic Zone Chattogram..jpg',
    imageAlt:
      'Gate at the entry point of Bangabandhu Sheikh Mujib Shilpanagar, Mirsarai Economic Zone, Chattogram',
  };

  readonly oneStop = {
    title: 'One-Stop Steel Structure Manufacturer',
    text: 'We build buildings. We are partners from initial consultations through effective design, production and assembly to the after-warranty service of the building.',
  };

  readonly tower = {
    title: 'Tower Fabrication Factory',
    text: 'NDE Steel Structures Ltd has started a new Tower Fabrication Factory, since our country have a huge demand of steel structure transmission towers whose main authority is PGCB. But in Bangladesh have no sufficient tower factory, as a result we depend on foreign countries. Considering upcoming demand & to contribute Bangladesh development, NDE Steel take decision to start Tower/Steel structure business.',
    image: 'assets/img/NDESSL Factory.png',
    imageAlt: 'NDE Steel Structures tower fabrication factory',
  };
}
