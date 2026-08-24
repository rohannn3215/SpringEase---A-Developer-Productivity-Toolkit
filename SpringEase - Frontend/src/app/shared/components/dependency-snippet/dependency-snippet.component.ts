import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dependency-snippet',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dependency-snippet border rounded-3 overflow-hidden bg-white shadow-sm">
      <!-- Tabs header -->
      <div class="d-flex align-items-center justify-content-between px-3 py-2 bg-light border-bottom">
        <ul class="nav nav-tabs border-bottom-0 card-header-tabs fs-7">
          <li class="nav-item">
            <button 
              class="nav-link py-1 px-3 fw-semibold" 
              [class.active]="activeTab === 'maven'"
              (click)="activeTab = 'maven'">
              <i class="bi bi-box-seam me-1 text-danger"></i> Maven (pom.xml)
            </button>
          </li>
          <li class="nav-item">
            <button 
              class="nav-link py-1 px-3 fw-semibold" 
              [class.active]="activeTab === 'gradle'"
              (click)="activeTab = 'gradle'">
              <i class="bi bi-lightning-charge me-1 text-primary"></i> Gradle (build.gradle)
            </button>
          </li>
        </ul>

        <button 
          type="button" 
          class="btn btn-sm btn-outline-dark py-1 px-3 fw-bold font-monospace fs-8"
          (click)="copySnippet()">
          <i [class]="copied ? 'bi bi-check2 text-success' : 'bi bi-clipboard me-1'"></i>
          {{ copied ? 'Copied to Clipboard' : 'Copy Dependency' }}
        </button>
      </div>

      <!-- Tab Contents -->
      <div class="p-3 bg-dark text-light">
        <pre *ngIf="activeTab === 'maven'" class="mb-0 font-monospace fs-7 text-warning overflow-auto"><code>&lt;dependency&gt;
    &lt;groupId&gt;{{ maven.groupId }}&lt;/groupId&gt;
    &lt;artifactId&gt;{{ maven.artifactId }}&lt;/artifactId&gt;
    &lt;version&gt;{{ maven.version }}&lt;/version&gt;
&lt;/dependency&gt;</code></pre>

        <pre *ngIf="activeTab === 'gradle'" class="mb-0 font-monospace fs-7 text-info overflow-auto"><code>{{ gradle }}</code></pre>
      </div>
    </div>
  `,
  styles: [`
    .fs-7 { font-size: 0.85rem; line-height: 1.4; }
    .fs-8 { font-size: 0.75rem; }
    .nav-tabs .nav-link {
      color: #64748b;
      border: 1px solid transparent;
      border-top-left-radius: 6px;
      border-top-right-radius: 6px;
    }
    .nav-tabs .nav-link.active {
      color: #0f172a;
      background-color: #ffffff;
      border-color: #e2e8f0 #e2e8f0 #ffffff;
    }
  `]
})
export class DependencySnippetComponent {
  @Input() maven = { groupId: 'com.springease', artifactId: 'springease-auth-starter', version: '1.0.0' };
  @Input() gradle = "implementation 'com.springease:springease-auth-starter:1.0.0'";

  activeTab: 'maven' | 'gradle' = 'maven';
  copied = false;

  get mavenXml(): string {
    return `<dependency>\n    <groupId>${this.maven.groupId}</groupId>\n    <artifactId>${this.maven.artifactId}</artifactId>\n    <version>${this.maven.version}</version>\n</dependency>`;
  }

  copySnippet(): void {
    const textToCopy = this.activeTab === 'maven' ? this.mavenXml : this.gradle;
    navigator.clipboard.writeText(textToCopy).then(() => {
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    });
  }
}
