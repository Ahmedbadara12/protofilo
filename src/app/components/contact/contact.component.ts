import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  email = 'ahmed.badr.mostafaa@gmail.com';
  isCopied = false;

  async copyEmail(): Promise<void> {
    if (!navigator?.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(this.email);
      this.isCopied = true;
      window.setTimeout(() => (this.isCopied = false), 2400);
    } catch (error) {
      console.error('Unable to copy email', error);
    }
  }
}
