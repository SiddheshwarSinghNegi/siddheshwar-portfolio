import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const skillCategories = [
  {
    id: 'languages',
    title: 'Languages & Frameworks',
    skills: [
      'Java (8/11+)',
      'Spring Boot',
      'Hibernate',
      'Python',
      'Golang',
      'C/C++',
      'C#',
      'Node.js',
      'React',
      'Angular',
      'TypeScript',
      'SQL',
      'Kotlin',
      'Android Development',
      'iOS Development',
      'OOP',
      'Web Development',
      'Algorithms',
      'Data Structures',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    skills: [
      'AWS (EC2, S3, RDS, Lambda, CloudWatch)',
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      'Jenkins',
      'Grafana',
      'Prometheus',
      'Azure',
      'Microservices Architecture',
      'Container Architectures',
      'Linux',
      'Unix',
    ],
  },
  {
    id: 'data',
    title: 'Data & Messaging',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'gRPC', 'REST', 'GraphQL', 'JSON', 'XML'],
  },
  {
    id: 'bigdata',
    title: 'AI/Big Data & Infra',
    skills: [
      'LLMs (BERT, OpenAI APIs)',
      'Spark',
      'HDFS',
      'Columnar DBs',
      'GPU/AI Training',
      'Performance Profiling',
      'Big Data',
    ],
  },
  {
    id: 'security',
    title: 'Security & Reliability',
    skills: [
      'Spring Security',
      'OAuth2',
      'JWT',
      'RBAC',
      'Zero-Trust Design',
      'OWASP Standards',
      'Observability',
      'CI/CD SRE',
    ],
  },
  {
    id: 'aiml',
    title: 'AI & ML',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'OpenCV',
      'TensorFlow',
      'PyTorch',
      'Transformers',
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24" data-testid="section-skills">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold font-heading gradient-text text-center mb-16" data-testid="text-skills-title">
          Skills & Technologies
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <Card
              key={category.id}
              className="backdrop-blur-sm p-6 hover-elevate"
              data-testid={`card-skill-category-${category.id}`}
            >
              <h3 className="text-lg font-bold text-primary mb-4" data-testid={`text-category-${category.id}`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="text-xs border-primary/30 hover:bg-primary/10 transition-colors"
                    data-testid={`badge-skill-${category.id}-${skill}`}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
