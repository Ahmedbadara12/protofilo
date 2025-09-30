import { Component, HostListener, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { SummaryComponent } from './components/summary/summary.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ContactComponent } from './components/contact/contact.component';
import { RevealDirective } from './directives/reveal.directive';

interface Section {
  id: string;
  label: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    HeaderComponent,
    SummaryComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    ContactComponent,
    RevealDirective
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  readonly sections: Section[] = [
    { id: 'home', label: 'Home' },
    { id: 'story', label: 'Story' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  isDarkMode = true;
  currentSection = this.sections[0].id;
  currentYear = new Date().getFullYear();
  navOpen = false;

  ngOnInit(): void {
    this.initializeTheme();
  }

  private initializeTheme(): void {
    const storedPreference = window.localStorage.getItem('preferred-theme');
    if (storedPreference) {
      this.isDarkMode = storedPreference === 'dark';
    } else {
      this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    document.documentElement.classList.toggle('dark', this.isDarkMode);
    document.body.classList.toggle('is-dark', this.isDarkMode);
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    let detectedSection = this.sections[0].id;
    for (const section of this.sections) {
      const el = document.getElementById(section.id);
      if (!el) {
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top <= 180 && rect.bottom >= 180) {
        detectedSection = section.id;
        break;
      }
    }
    this.currentSection = detectedSection;
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    document.documentElement.classList.toggle('dark', this.isDarkMode);
    document.body.classList.toggle('is-dark', this.isDarkMode);
    window.localStorage.setItem('preferred-theme', this.isDarkMode ? 'dark' : 'light');
  }

  toggleNav(): void {
    this.navOpen = !this.navOpen;
  }

  closeNav(): void {
    this.navOpen = false;
  }
}
