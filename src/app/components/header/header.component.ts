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
  readonly focusPillars = ['Angular Development (v17+)', 'Performance Optimization', 'UI/UX Implementation', 'API Integration'];

  readonly highlightCards = [
    {
      title: 'Front-End Developer',
      subtitle: 'Smartly Techs',
      meta: 'March 2023 - Present',
      description: 'Leading a modular Angular 17 ERP platform for Finance, HR, and Logistics teams with PrimeNG, NgRx, and reusable architecture.',
      tags: ['Angular 17', 'PrimeNG', 'NgRx']
    },
    {
      title: 'Impact Highlights',
      subtitle: 'Process & Quality',
      meta: '2024',
      description: 'Cut delivery time by 20%, boosted client satisfaction by 10%, and reduced bugs by 15% with testing, CI/CD, and shared UI libraries.',
      tags: ['CI/CD', 'Testing', 'Design Systems']
    }
  ];

  readonly availability = {
    status: 'Open for front-end collaborations',
    note: 'Let\'s build responsive, accessible Angular experiences together.'
  };
}
