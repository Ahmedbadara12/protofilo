import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../directives/reveal.directive';

interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

interface Project {
  title: string;
  description: string;
  stack: string[];
  status: string;
  highlight: string;
  links: ProjectLink[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  readonly projects: Project[] = [
    {
      title: 'Newsroom Control Center',
      description: 'Live editorial control suite with timeline visualisations, permission-aware tooling, and battle-tested performance budgets.',
      stack: ['Angular 17', 'PrimeNG', 'Nx Monorepo', 'WebSockets'],
      status: 'In Production',
      highlight: 'Cut publishing time by 43% with streamlined workflows and reusable UX patterns.',
      links: [
        { label: 'View Case Study', href: 'https://www.linkedin.com/in/ahmed-badr-914587319/', external: true },
        { label: 'Design System Starter', href: 'https://hr-erp-sytem.vercel.app/', external: true }
      ]
    },
    {
      title: 'FreshCart Commerce',
      description: 'End-to-end e-commerce platform with localized storefronts, Stripe billing, and offline-ready cart experiences.',
      stack: ['Angular', 'Stripe', 'RxJS', 'Tailwind'],
      status: 'Launched',
      highlight: 'Achieved 95+ Lighthouse performance and sub-second route transitions on mid-tier devices.',
      links: [
        { label: 'Live Demo', href: 'https://e-commerceahmedbadr.netlify.app/login', external: true }
      ]
    },
    {
      title: 'Pulse Design Ops',
      description: 'Internal tooling that turns Figma tokens into Angular theme packages with synchronized motion primitives.',
      stack: ['Angular', 'Design Tokens', 'Motion'],
      status: 'In Progress',
      highlight: 'Automating theme drift fixes and empowering designers to ship prototypes directly to production-ready components.',
      links: [
        { label: 'Let\'s collaborate', href: 'mailto:ahmed.badr.mostafaa@gmail.com' }
      ]
    }
  ];
}
