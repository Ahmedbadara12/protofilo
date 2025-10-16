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
      company: 'Smartly Techs',
      role: 'Front-End Developer',
      period: 'March 2023 - Present',
      location: 'Cairo, Egypt (Hybrid)',
      current: true,
      achievements: [
        'Led development of a modular Angular 17 ERP system (Finance, HR, and Logistics modules) using TypeScript, PrimeNG, and NgRx, achieving a 20% reduction in development time through reusable components and clean architecture.',
        'Improved UI/UX workflows by collaborating with design teams to implement a shared component library, raising client satisfaction by 10%.',
        'Integrated RESTful APIs with RxJS interceptors and implemented route guards and lazy loading, improving system reliability and load performance.',
        'Optimized the codebase through version control best practices (Git/GitHub), linting, and unit testing, enhancing maintainability and reducing bugs by 15%.'
      ],
      tools: ['Angular 17', 'TypeScript', 'PrimeNG', 'NgRx', 'RxJS']
    },
    {
      company: 'Thebes Academy',
      role: 'B.Sc. in Computer Science',
      period: 'September 2018 - August 2022',
      location: 'Cairo, Egypt',
      achievements: [
        'Specialized in Software Engineering and Web Technologies.',
        'Completed coursework in Object-Oriented Programming, Data Structures, Algorithms, Database Systems, and Web Development.',
        'Built multiple academic projects using HTML5, CSS3, JavaScript, and Angular, demonstrating a strong foundation in UI/UX and responsive design.',
        'Graduated with practical skills in front-end development, RESTful API integration, and client-server architecture.'
      ],
      tools: ['Angular', 'HTML5/CSS3', 'JavaScript', 'REST APIs']
    }
  ];
}
