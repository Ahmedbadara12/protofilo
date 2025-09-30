import { AfterViewInit, Directive, ElementRef, Input, OnDestroy, Renderer2 } from '@angular/core';

type RevealEffect = 'fade-up' | 'fade-right' | 'fade-left' | 'scale-up';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  private effect: RevealEffect = 'fade-up';

  @Input()
  set appReveal(value: RevealEffect | '') {
    this.effect = (value && value.length ? value : 'fade-up') as RevealEffect;
  }

  @Input() revealDelay = 0;

  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>, private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    const element = this.el.nativeElement;
    this.renderer.addClass(element, 'will-reveal');
    if (this.revealDelay) {
      this.renderer.setStyle(element, '--reveal-delay', `${this.revealDelay}ms`);
    }

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.renderer.addClass(element, 'is-visible');
          this.renderer.addClass(element, `reveal-${this.effect}`);
          this.observer?.disconnect();
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -10% 0px'
    });

    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
