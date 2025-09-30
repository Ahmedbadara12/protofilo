import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../directives/reveal.directive';

interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  achievements: string[];
  tools: string[];
  current?: boolean;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  readonly experiences: Experience[] = [
    {
      company: 'Smartly.Techs',
      role: 'Frontend Engineer',
      period: 'Sept 2024 - Present',
      location: 'Cairo, Egypt - Hybrid',
      current: true,
      achievements: [
        'Led the redesign of newsroom authoring tools, pairing Angular animations with editorial-grade performance budgets.',
        'Introduced motion and design token libraries that reduced handoff churn by 35%.',
        'Partnered with backend teams to deliver streaming data views with graceful fallbacks and skeleton states.'
      ],
      tools: ['Angular 17', 'PrimeNG', 'Nx', 'Storybook']
    },
    {
      company: 'Freelance / Labs',
      role: 'Frontend Specialist',
      period: '2023 - 2024',
      location: 'Remote',
      achievements: [
        'Built FreshCart, a performance-focused commerce experience with Stripe and offline-ready carts.',
        'Developed reusable UX foundations for ERP dashboards serving finance and logistics teams.',
        'Mentored junior developers on TypeScript patterns and accessibility-first workflows.'
      ],
      tools: ['Angular', 'Tailwind', 'Stripe', 'Lighthouse']
    }
  ];
}
