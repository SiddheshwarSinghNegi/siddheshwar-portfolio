import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 'ai-insights',
    title: 'AI-Driven Predictive Insights Platform',
    description:
      'Cloud-native platform on AWS with React dashboard for real-time analytics, handling millions of events/day with 99.95% uptime.',
    tech: ['AWS EKS', 'SageMaker', 'Lambda', 'DynamoDB', 'React', 'Python', 'Docker'],
    github: 'https://github.com/SiddheshwarSinghNegi/-AI-Driven-Predictive-Insights-Platform',
    highlights: ['40% performance boost', '25% accuracy improvement', '99.95% uptime'],
  },
  {
    id: 'ecommerce',
    title: 'Next-Gen Intelligent E-Commerce Platform',
    description:
      'Cloud-native e-commerce with Spring, Kafka, Docker, Kubernetes enabling 99.95% uptime and 10M+ requests/day.',
    tech: ['Java Spring Boot', 'Kafka', 'GraphQL', 'PostgreSQL', 'Redis', 'Kubernetes'],
    github:
      'https://github.com/SiddheshwarSinghNegi/Next-Gen-Intelligent-E-Commerce-Platform-Cloud-Native-AI-Enhanced-Microservices-',
    highlights: ['40% lower latency', '35% faster checkouts', 'Sub-200ms API response'],
  },
  {
    id: 'energy',
    title: 'Edge-Cloud AI Platform for Energy Optimization',
    description:
      'Edge-cloud platform with Python for real-time EV telemetry optimization and predictive maintenance.',
    tech: ['Python', 'AWS IoT Core', 'Kubernetes', 'Transformers', 'React', 'Grafana'],
    github: 'https://github.com/SiddheshwarSinghNegi/-Edge-Cloud-AI-Platform-for-Predictive-Energy-Fleet-Optimization',
    highlights: ['45% failure reduction', 'Improved energy efficiency', 'Real-time monitoring'],
  },
  {
    id: 'social-media',
    title: 'Real-Time Multimodal Social Media Intelligence',
    description:
      'Python cloud-native platform with FastAPI, Kafka, Flink processing 10M+ daily events with LLM integration.',
    tech: ['FastAPI', 'LLAMA-3', 'LangChain', 'Kafka', 'Flink', 'AWS EKS', 'Angular'],
    github: 'https://github.com/SiddheshwarSinghNegi/Real-Time-Multimodal-Social-Media-Intelligence-Platform',
    highlights: ['30% better moderation', '25% CTR increase', 'Sub-150ms latency'],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-background to-background/90" data-testid="section-projects">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold font-heading gradient-text text-center mb-16" data-testid="text-projects-title">
          Featured Projects
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="backdrop-blur-sm p-6 hover-elevate hover:scale-[1.02] transition-all"
              data-testid={`card-project-${project.id}`}
            >
              <h3 className="text-xl font-bold text-foreground mb-3" data-testid={`text-project-title-${project.id}`}>
                {project.title}
              </h3>
              <p className="text-muted-foreground mb-4" data-testid={`text-project-desc-${project.id}`}>
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs" data-testid={`badge-tech-${project.id}-${tech}`}>
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="space-y-2 mb-4">
                {project.highlights.map((highlight, idx) => (
                  <p
                    key={idx}
                    className="text-sm text-accent flex items-center gap-2"
                    data-testid={`text-highlight-${project.id}-${idx}`}
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {highlight}
                  </p>
                ))}
              </div>
              <div className="flex gap-3">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="hover-elevate"
                  data-testid={`button-github-${project.id}`}
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
