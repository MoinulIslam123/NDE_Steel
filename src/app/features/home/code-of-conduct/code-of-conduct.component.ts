import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-code-of-conduct',
  standalone: true,
  templateUrl: './code-of-conduct.component.html',
  styleUrl: './code-of-conduct.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeOfConductComponent {
  private readonly sanitizer = inject(DomSanitizer);

  // Same file as your original (the %20 encoding is applied by encodeURI)
  readonly pdfPath = encodeURI('assets/pdf_file/QM - 01.1 Code of Conduct.pdf');
  readonly downloadName = 'NDESSL Code of Conduct.pdf';

  // Angular blocks iframe URLs unless they are marked as trusted
  readonly pdfUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfPath);
}
