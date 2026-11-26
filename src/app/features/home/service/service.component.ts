import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-service',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './service.component.html',
  styleUrl: './service.component.css',
})
export class ServiceComponent implements AfterViewInit {
  mainServices = [
    {
      title: 'Certified Cotton Supply',
      icon: 'verified',
      desc: 'Trusted supplier of cotton under BCI, Regenagri, CmiA, Organic (NOP & NPOP), IC2 and USCTP programs, and other programs on request.',
    },
    {
      title: 'Sustainable Fiber Sourcing',
      icon: 'eco',
      desc: 'Environment-friendly, value-added fibers: recycled fibers, regenerated cellulosic fibers, recycled PET and dope-dyed PET fibers.',
    },
    {
      title: 'Import & Indenting',
      icon: 'local_shipping',
      desc: 'We supply all types of man-made fiber, plus Viscose, Tencel, Modal, Flax and Mint, placing orders with overseas manufacturers on your behalf.',
    },
    {
      title: 'Export & Trading',
      icon: 'public',
      desc: 'As importer, exporter, trader and indentor, we connect buyers and manufacturers with organized documentation.',
    },
  ];

  additionalServices = [
    {
      title: 'Fiber Process Technical Service',
      icon: 'science',
      desc: 'We don’t only supply fibers. We also provide fiber process–related technical service so the material performs in your production.',
    },
    {
      title: 'Fiber & Program Matching',
      icon: 'tune',
      desc: 'Share your product and your buyers’ requirements and we will help you choose the right fiber or cotton program.',
    },
  ];

  processSteps = [
    {
      id: '01',
      title: 'Enquiry',
      desc: 'Tell us the fiber or cotton program you need',
    },
    { id: '02', title: 'Quotation', desc: 'Options, pricing, lead times' },
    {
      id: '03',
      title: 'Order & Import',
      desc: 'We place and manage the order',
    },
    {
      id: '04',
      title: 'Delivery & Support',
      desc: 'Material arrives, technical help follows',
    },
  ];

  ngAfterViewInit() {
    this.initScrollReveal();
  }

  // ================= SCROLL ANIMATION =================
  initScrollReveal() {
    // Guard for Angular SSR / prerender (no DOM on the server)
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const elements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((el) => observer.observe(el));
  }
}
