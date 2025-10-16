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
      title: 'Angular & UI Engineering',
      items: ['Angular Development (v17+)', 'UI/UX Implementation', 'Cross-Platform Responsiveness']
    },
    {
      title: 'Performance & Quality',
      items: ['Performance Optimization', 'Debugging & Testing', 'Version Control & CI/CD']
    },
    {
      title: 'Architecture & Collaboration',
      items: ['State Management', 'API Integration', 'Collaboration & Agile']
    }
  ];
}
