import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  QueryList,
  ViewChildren,
  Renderer2,
  OnInit,
  Directive,
} from '@angular/core';

@Component({
  selector: 'app-why-nde',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-nde.component.html',
  styleUrl: './why-nde.component.css',
})
export class WhyNdeComponent implements AfterViewInit {
  // <-- implement OnInit
  @ViewChildren('cards') cards!: QueryList<ElementRef>;

  constructor(private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    this.initScrollReveal();
    
  }
  initScrollReveal() {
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
