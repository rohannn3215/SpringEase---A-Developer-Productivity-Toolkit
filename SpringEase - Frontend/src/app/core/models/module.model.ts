export type ModuleCategory = 'All' | 'Security' | 'Validation' | 'API' | 'PDF' | 'Excel';

export interface KeyClass {
  name: string;
  type: 'Class' | 'Interface' | 'Annotation' | 'Exception' | 'Service';
  description: string;
}

export interface SpringEaseModule {
  id: string;
  name: string;
  title: string;
  version: string;
  category: Exclude<ModuleCategory, 'All'>;
  shortDescription: string;
  fullDescription: string;
  tags: string[];
  mavenDependency: {
    groupId: string;
    artifactId: string;
    version: string;
  };
  gradleDependency: string;
  features: string[];
  keyClasses: KeyClass[];
  usageExample: string;
  githubUrl: string;
  downloadCount?: number;
  lastUpdated?: string;
}
