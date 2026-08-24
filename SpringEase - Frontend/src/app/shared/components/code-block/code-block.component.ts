import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-code-block',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="code-block-container rounded-3 border overflow-hidden bg-dark text-light shadow-sm">
      <div class="code-header d-flex align-items-center justify-content-between px-3 py-2 border-bottom border-secondary border-opacity-25 bg-black bg-opacity-40">
        <span class="font-monospace fs-8 text-white-50">{{ title || language || 'Snippet' }}</span>
        <button 
          type="button" 
          class="btn btn-sm btn-outline-light py-0 px-2 font-monospace fs-8 d-flex align-items-center gap-1"
          (click)="copyCode()">
          <i [class]="copied ? 'bi bi-check2 text-success' : 'bi bi-clipboard'"></i>
          <span>{{ copied ? 'Copied!' : 'Copy' }}</span>
        </button>
      </div>
      <pre class="p-3 mb-0 font-monospace fs-7 text-success overflow-auto" style="max-height: 400px; white-space: pre;"><code>{{ code }}</code></pre>
    </div>
  `,
  styles: [`
    .fs-7 { font-size: 0.85rem; line-height: 1.5; }
    .fs-8 { font-size: 0.75rem; }
  `]
})
export class CodeBlockComponent {
  @Input() code = '';
  @Input() language = 'java';
  @Input() title?: string;

  copied = false;

  copyCode(): void {
    navigator.clipboard.writeText(this.code).then(() => {
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    });
  }
}
