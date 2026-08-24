import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-json-viewer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="json-viewer-card rounded-3 shadow-sm border border-secondary border-opacity-25 overflow-hidden">
      <div class="header d-flex align-items-center justify-content-between px-3 py-2 bg-dark text-light border-bottom border-secondary border-opacity-25">
        <div class="d-flex align-items-center gap-2">
          <span class="dot bg-danger"></span>
          <span class="dot bg-warning"></span>
          <span class="dot bg-success"></span>
          <small class="ms-2 text-white-50 font-monospace">{{ title || 'JSON Response' }}</small>
        </div>
        <div class="d-flex align-items-center gap-2">
          <span *ngIf="badge" class="badge" [ngClass]="badgeClass">{{ badge }}</span>
          <button class="btn btn-sm btn-outline-light py-0 px-2 font-monospace fs-7" (click)="copyToClipboard()">
            <i [class]="copied ? 'bi bi-check2 text-success' : 'bi bi-clipboard'"></i>
            {{ copied ? 'Copied' : 'Copy' }}
          </button>
        </div>
      </div>
      <pre class="bg-dark text-success p-3 mb-0 font-monospace fs-7 overflow-auto" style="max-height: 400px;"><code>{{ formattedJson }}</code></pre>
    </div>
  `,
  styles: [`
    .json-viewer-card pre {
      letter-spacing: 0.3px;
      line-height: 1.5;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
    }
    .fs-7 { font-size: 0.85rem; }
  `]
})
export class JsonViewerComponent {
  @Input() data: any;
  @Input() title?: string;
  @Input() badge?: string;
  @Input() badgeClass = 'bg-primary';

  copied = false;

  get formattedJson(): string {
    if (typeof this.data === 'string') {
      try {
        return JSON.stringify(JSON.parse(this.data), null, 2);
      } catch {
        return this.data;
      }
    }
    return JSON.stringify(this.data, null, 2);
  }

  copyToClipboard(): void {
    navigator.clipboard.writeText(this.formattedJson).then(() => {
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    });
  }
}
