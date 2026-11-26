import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface Office {
  title: string;
  lines: string[];
}

interface Phone {
  label: string;
  display: string;
  href: string;
}
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly sanitizer = inject(DomSanitizer);

  readonly offices: Office[] = [
    {
      title: 'Corporate Office',
      lines: [
        'House # 22, Road # 4, Block-C, Banani',
        'Dhaka-1213, Bangladesh',
      ],
    },
    {
      title: 'Factory Office',
      lines: [
        'Mouja # Paragaon (Borochala) Bhaluka-2240,',
        'Mymensingh, Bangladesh.',
      ],
    },
  ];

  readonly phones: Phone[] = [
    { label: 'Tel', display: '+880-2-58811504-10', href: 'tel:+880258811504' },
    { label: 'Galvanize', display: '01321150626', href: 'tel:01321150626' },
    { label: 'Call', display: '01708804102', href: 'tel:01708804102' },
    { label: 'Call', display: '01708140555', href: 'tel:01708140555' },
    { label: 'Call', display: '01701205450', href: 'tel:01701205450' },
  ];

  readonly mapUrl: SafeResourceUrl =
    this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3650.731717750582!2d90.401799!3d23.792566!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x509f4b78691931f7!2sNDE%20HOUSE%2C%20National%20Development%20Engineers%20Ltd.%20(NDE)%20Head%20Office!5e0!3m2!1sbn!2sbd!4v1643625046795!5m2!1sbn!2sbd',
    );

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  readonly sending = signal(false);
  readonly sent = signal(false);

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.sending.set(true);

    // TODO: replace with your real API call, for example:
    // this.http.post('/api/contact', this.form.getRawValue()).subscribe(...)
    setTimeout(() => {
      this.sending.set(false);
      this.sent.set(true);
      this.form.reset();
      setTimeout(() => this.sent.set(false), 5000);
    }, 800);
  }
}
