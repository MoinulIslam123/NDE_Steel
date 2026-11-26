import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  Inject,
  OnDestroy,
  PLATFORM_ID,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface Faq {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css'],
})
export class FaqComponent implements AfterViewInit, OnDestroy {
  faqs: Faq[] = [
    {
      question: 'What types of fibers do you supply?',
      answer:
        'We supply all types of man-made fiber, along with environment-friendly and value-added fibers: recycled fibers, regenerated cellulosic fibers, recycled PET fibers, dope-dyed PET fibers, and cellulosic fibers such as Viscose, Tencel, Modal, Flax and Mint.',
    },
    {
      question: 'What do you mean by sustainable value-added fibers?',
      answer:
        'These are fibers that are kinder to the environment and add value to your final product, for example recycled fibers, regenerated cellulosic fibers, recycled PET and dope-dyed PET fibers.',
    },
    {
      question: 'Do you only supply one type of fiber or one source?',
      answer:
        'No. We source a range of fibers, so we can match the fiber to your production needs and product rather than offering a single option.',
    },
    {
      question: 'Can you source a specific fiber I need?',
      answer:
        'Yes. Please send us the fiber type, your specification, and the quantity you need. We will check with suppliers and come back with the options that are available.',
    },
    {
      question: 'What does an indentor do?',
      answer:
        'As an indentor, we place orders with overseas manufacturers on your behalf for the fibers you specify, and coordinate the order until the goods reach you.',
    },
    {
      question: 'Do you handle import and shipping?',
      answer:
        'Yes. Once you approve a quotation, we place the order and manage shipping and import formalities, so you deal with one team instead of several.',
    },
    {
      question: 'How do I request a quotation?',
      answer:
        'Use the form on our Contact page or call us. Tell us the fiber type, your specification, the quantity, and when you need it, and we will send options with pricing and lead times.',
    },
    {
      question: 'How long does delivery take?',
      answer:
        'Delivery time depends on the fiber, the supplier, and shipping. Your quotation will state the expected lead time for your order.',
    },
    {
      question: 'Do you provide technical service?',
      answer:
        'Yes. We don’t only supply fibers. We also provide fiber process–related technical service, so the fiber you receive works well in your production.',
    },
    {
      question: 'Can you help me choose the right fiber?',
      answer:
        'Yes. Share your product, production process and requirements, and we will help you shortlist suitable fibers.',
    },
    {
      question: 'Are you a member of the International Cotton Association?',
      answer:
        'Yes. NDE Global Trade Limited is an ICA member (Agent Plus) for 2026, committed to the principles of safe trading that the Association champions.',
    },
  ];

  // Search box text (bound in the template)
  query = '';

  get filteredFaqs(): Faq[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.faqs;
    return this.faqs.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q),
    );
  }

  private observer?: IntersectionObserver;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser || !('IntersectionObserver' in window)) return;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    document
      .querySelectorAll('#faq .reveal, #faq.reveal')
      .forEach((el) => this.observer!.observe(el));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
