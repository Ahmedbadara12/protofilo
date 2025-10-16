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
      title: 'ERP Platform',
      description: 'Developed a scalable, modular ERP web application using Angular 17, TypeScript, and PrimeNG across Finance, HR, and Logistics modules.',
      stack: ['Angular 17', 'TypeScript', 'PrimeNG', 'NgRx state management', 'REST APIs', 'Lazy loading'],
      status: 'In Production',
      highlight: 'Integrated RESTful APIs with NgRx, applied lazy loading for faster navigation, and designed reusable dashboards that cut new module setup time by 20%.',
      links: [
        { label: 'ERP Platform', href: 'https://hr-erp-sytem.vercel.app/', external: true }
      ]
    },
    {
      title: 'Egyptian Football Association Media Center',
      description: 'Developed and maintained the frontend interface of the EFA Media Center platform using ASP.NET MVC and Razor views.',
      stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'jQuery', 'Bootstrap', 'ASP.NET MVC', 'Razor Views'],
      status: 'Launched',
      highlight: 'Partnered with backend and DevOps to ship responsive, cross-browser experiences, optimized load times, and Git/GitLab-reviewed UI components aligned with newsroom workflows.',
      links: [
        { label: 'Visit mediacenter.efa.com.eg', href: 'https://mediacenter.efa.com.eg/', external: true }
      ]
    },
    {
      title: 'Egyptian Football Association Website (EFA)',
      description: 'Developed and maintained the official EFA website on Umbraco CMS integrated with ASP.NET MVC.',
      stack: ['ASP.NET MVC', 'Umbraco CMS', 'C#', 'HTML5', 'CSS3', 'jQuery', 'Razor'],
      status: 'Launched',
      highlight: 'Delivered multi-language (Arabic, English, French) experiences, custom content modules, and optimized caching and SEO for high-traffic sports coverage while partnering with design and backend teams.',
      links: [
        { label: 'Visit efa.com.eg', href: 'https://www.efa.com.eg', external: true }
      ]
    },
    {
      title: 'Eldar News Portal',
      description: 'Built a dynamic news publishing platform with HTML, CSS, and vanilla JavaScript, ensuring cross-browser compatibility and accessibility.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Accessibility', 'SEO'],
      status: 'Launched',
      highlight: 'Designed responsive article templates that achieved a 95% mobile responsiveness score and improved visibility with SEO-friendly structures and navigation flows.',
      links: [
        { label: 'Explore aldarnews.net', href: 'https://aldarnews.net/home', external: true }
      ]
    },
    {
      title: 'Admin News Panel (Angular)',
      description: 'Responsive admin dashboard for managing news articles, categories, and users with reusable Angular components and Tailwind styling.',
      stack: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS', 'REST API'],
      status: 'In Progress',
      highlight: 'Implemented CRUD operations with real-time REST updates, role-based access (Admin and Editor) using guards and interceptors, and dynamic tables with sorting, filtering, and pagination.',
      links: [
        { label: 'Discuss the build', href: 'mailto:ahmed.badr.mostafaa@gmail.com' }
      ]
    }
  ];
}

