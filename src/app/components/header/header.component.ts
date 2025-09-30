import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { animate, query, stagger, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  animations: [
    trigger('heroIntro', [
      transition(':enter', [
        query('.hero-line', [
          style({ opacity: 0, transform: 'translateY(24px)' }),
          stagger(120, [
            animate('640ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true }),
        query('.hero-card', [
          style({ opacity: 0, transform: 'translateY(32px)' }),
          stagger(160, [
            animate('720ms 160ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class HeaderComponent {
  readonly focusPillars = ['Craftsmanship', 'Performance', 'Inclusive UX'];

  readonly highlightCards = [
    {
      title: 'Frontend Engineer',
      subtitle: 'Smartly.Techs',
      meta: 'Since Sept 2024',
      description: 'Shaping design systems and newsroom tooling for fast-moving editorial teams.',
      tags: ['Angular 17', 'PrimeNG', 'NgRx']
    },
    {
      title: 'Currently Exploring',
      subtitle: 'Micro-animations & DX',
      meta: 'Side Projects - 2025',
      description: 'Building reusable animation primitives and streamlining developer workflows.',
      tags: ['Motion Choreography', 'Design Tokens']
    }
  ];

  readonly availability = {
    status: 'Available for select collaborations Q4 - 2025',
    note: 'Let\'s partner on ambitious Angular products with expressive interfaces.'
  };
}
