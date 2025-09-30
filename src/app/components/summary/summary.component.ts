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
      year: '2025',
      title: 'Designing joyful Angular experiences',
      description: 'Leading frontend initiatives that fuse robust architecture with expressive UI for newsroom tools and enterprise dashboards.'
    },
    {
      year: '2024',
      title: 'Shipped modular ERP platforms',
      description: 'Built design systems, shared component libraries, and performance budgets that keep multi-team products fast and cohesive.'
    },
    {
      year: '2023',
      title: 'Fell in love with motion and storytelling',
      description: 'Experimented with micro-interactions, prototyping workflows in Figma, and translating them into accessible Angular animations.'
    }
  ];

  readonly principles = ['Lead with empathy', 'Render fast', 'Stay curious'];

  readonly narrative: string[] = [
    'I am a frontend engineer focused on crafting Angular products that balance speed, clarity, and delight. My work thrives at the intersection of design systems and motion, pairing component rigor with expressive detail.',
    'Currently at Smartly.Techs I am shaping resilient newsroom tooling, codifying design tokens, and mentoring teams on patterns that keep delivery smooth. I love collaborating with product and editorial partners to translate complex stories into elegant interfaces.',
    'Away from client work, I explore building reusable animation primitives, refining developer tooling, and sharing what I learn with the community. I am always curious about how thoughtful motion and accessibility can co-exist in production apps.'
  ];
}
