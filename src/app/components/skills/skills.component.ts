import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../directives/reveal.directive';

interface SkillGroup {
  title: string;
  items: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  readonly skillGroups: SkillGroup[] = [
    {
      title: 'Core Frontend',
      items: ['Angular 17+', 'TypeScript', 'RxJS', 'NgRx', 'Reactive Forms', 'SSR']
    },
    {
      title: 'Design & Experience',
      items: ['Design systems', 'Design tokens', 'Figma', 'Micro-interactions', 'Accessibility audits']
    },
    {
      title: 'Architecture & Tooling',
      items: ['Nx Monorepos', 'REST & GraphQL', 'PrimeNG', 'Angular Material', 'Testing Library']
    },
    {
      title: 'Collaboration',
      items: ['Product strategy', 'Mentoring', 'Workshops', 'Stakeholder storytelling']
    }
  ];
}
