import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Milestone {
  year: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './summary.component.html',
  styleUrl: './summary.component.scss',
})
export class SummaryComponent {
  readonly milestones: Milestone[] = [
    {
      year: '2023 - Present',
      title: 'Front-End Developer | Smartly Techs',
      description: 'Leading the modular Angular 17 ERP system for Finance, HR, and Logistics modules to keep delivery fast and scalable.'
    },
    {
      year: '2024',
      title: 'Performance and process improvements',
      description: 'Achieved measurable gains with reusable component design, client-facing quality improvements, and performance-focused workflows.'
    },
    {
      year: '2018 - 2022',
      title: 'B.Sc. Computer Science | Thebes Academy',
      description: 'Focused on software engineering, web technologies, and responsive UI projects that cemented front-end foundations.'
    }
  ];

  readonly expertise = [
    'Angular Development (v17+)',
    'Performance Optimization',
    'Cross-Platform Responsiveness',
    'Version Control & CI/CD',
    'Debugging & Testing',
    'UI/UX Implementation',
    'State Management',
    'Collaboration & Agile',
    'API Integration'
  ];

  readonly narrative: string[] = [
    'Creative and detail-oriented Front-End Developer specialized in Angular 17, TypeScript, and modern UI frameworks.',
    'Proven record of improving application performance and scalability through clean architecture and reusable component design.',
    'Strong collaborator partnering with cross-functional teams to deliver responsive, accessible, and high-impact user experiences.'
  ];
}

