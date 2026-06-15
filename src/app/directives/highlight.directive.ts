import { Directive, ElementRef, HostListener, Renderer2, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  // Let user customize the shadow color if they want
  @Input() appHighlightColor: string = 'rgba(99, 102, 241, 0.4)';

  constructor(private el: ElementRef, private renderer: Renderer2) {
    // Set initial transition style for smooth animation
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'all 0.3s ease');
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(-3px) scale(1.01)');
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', `0 10px 25px 0 ${this.appHighlightColor}`);
    this.renderer.setStyle(this.el.nativeElement, 'border-color', 'rgba(99, 102, 241, 0.5)');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'transform', 'translateY(0) scale(1)');
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', 'none');
    this.renderer.setStyle(this.el.nativeElement, 'border-color', 'rgba(255, 255, 255, 0.07)');
  }
}
