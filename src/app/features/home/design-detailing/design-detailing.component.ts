import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-design-detailing',
  standalone: true,
  templateUrl: './design-detailing.component.html',
  styleUrl: './design-detailing.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DesignDetailingComponent {
  readonly designImage = 'assets/img/design1_50.jpg';
  readonly designImageAlt =
    'NDE Steel Structures design and detailing team at work';

  readonly softwareImage = 'assets/img/design2_50.jpg';
  readonly softwareImageAlt =
    'Design and manufacturing software used at NDE Steel Structures';

  readonly designParagraphs: string[] = [
    'NDE Steel Structures ltd. has an in house design department that is led by a highly professional designer supported with a number of other designers and detailers. The design team relentlessly endeavors to provide the client with the most economic design, in keeping with the functionality as well as aesthetically as beautiful as possible. The excellent team of designers and detailers work tirelessly to bring out the most error free design from approval drawing to the shop drawing that needs minimum revision or modification at field level.',
    'NDE Steel Structures Ltd. buildings are designed in compliance with the latest design and building codes. The design and engineering department is equipped with the latest design and detailing software along with the relevant books on building codes related to steel building.',
  ];

  readonly codes: string[] = [
    'IBC 2006',
    'AISC 2005',
    'AWS 2006',
    'MBMA 2006',
    'AWS 2007',
  ];

  readonly software =
    'We use Modern and Appropriate Software for our Manufacturing Process and Design.';
}
