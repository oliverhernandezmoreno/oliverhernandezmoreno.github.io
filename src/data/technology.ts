export type ExpertiseLevel = 'Advanced' | 'Intermediate' | 'Working Knowledge' | 'Exposure';

/**
 * Evidence based on the portfolio profile, supplied project results and named
 * tools. Adjust levels here as additional project or work evidence is added.
 */
export const technologyGroups: { category: string; items: { name: string; level: ExpertiseLevel }[] }[] = [
  { category: 'Backend Engineering', items: [
    { name: 'Python', level: 'Exposure' }, { name: 'FastAPI', level: 'Exposure' },
    { name: 'Java', level: 'Exposure' }, { name: 'Spring Boot', level: 'Exposure' },
    { name: 'C#', level: 'Exposure' }, { name: '.NET', level: 'Exposure' },
    { name: 'Node.js', level: 'Working Knowledge' }, { name: 'NestJS', level: 'Exposure' },
    { name: 'TypeScript', level: 'Working Knowledge' }, { name: 'REST APIs', level: 'Working Knowledge' },
    { name: 'OpenAPI', level: 'Exposure' },
  ]},
  { category: 'Cloud & DevOps', items: [
    { name: 'AWS', level: 'Exposure' }, { name: 'Azure', level: 'Working Knowledge' },
    { name: 'GCP', level: 'Exposure' }, { name: 'Docker', level: 'Working Knowledge' },
    { name: 'Kubernetes', level: 'Working Knowledge' }, { name: 'Terraform', level: 'Working Knowledge' },
    { name: 'GitHub Actions', level: 'Working Knowledge' }, { name: 'CI/CD', level: 'Working Knowledge' },
    { name: 'GitOps', level: 'Exposure' }, { name: 'Linux', level: 'Exposure' },
  ]},
  { category: 'Software Architecture', items: [
    { name: 'Microservices', level: 'Working Knowledge' }, { name: 'Clean Architecture', level: 'Exposure' },
    { name: 'SOLID', level: 'Exposure' }, { name: 'Hexagonal Architecture', level: 'Exposure' },
    { name: 'API Management', level: 'Exposure' }, { name: 'OpenTelemetry', level: 'Working Knowledge' },
  ]},
  { category: 'Data Engineering', items: [
    { name: 'PostgreSQL', level: 'Working Knowledge' }, { name: 'MongoDB', level: 'Exposure' },
    { name: 'Prisma', level: 'Working Knowledge' },
  ]},
  { category: 'Artificial Intelligence', items: [
    { name: 'RAG', level: 'Exposure' }, { name: 'LLM', level: 'Working Knowledge' },
    { name: 'AI Agents', level: 'Working Knowledge' }, { name: 'MCP', level: 'Exposure' },
    { name: 'Spec-Driven Development', level: 'Working Knowledge' },
  ]},
  { category: 'Product & Business Analysis', items: [
    { name: 'Scrum', level: 'Intermediate' }, { name: 'Kanban', level: 'Working Knowledge' },
    { name: 'Jira', level: 'Working Knowledge' }, { name: 'Confluence', level: 'Working Knowledge' },
    { name: 'BPMN 2.0', level: 'Exposure' }, { name: 'AS-IS / TO-BE', level: 'Working Knowledge' },
    { name: 'Bizagi', level: 'Exposure' }, { name: 'Microsoft Visio', level: 'Exposure' },
    { name: 'Lucidchart', level: 'Exposure' },
  ]},
];
