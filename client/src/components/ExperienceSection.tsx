import { Card } from '@/components/ui/card';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    id: 'uofa-researcher',
    role: 'Researcher',
    company: 'University of Arizona',
    location: 'Tucson, United States',
    period: 'Jul 2025 - Present',
    icon: GraduationCap,
    achievements: [
      'Architected scalable humor/joke detection system with 150K+ samples; fine-tuned BERT & DeBERTa-v3 achieving 85-90% F1',
      'Designed context-aware multimodal pipeline with LoRA-tuned LLMs (LLAMA-3, Mistral) enhancing sarcasm detection by 5-8% F1',
      'Deployed streaming analytics platform with Kafka, Flink, FastAPI achieving sub-50ms inference latency',
      'Mentored junior researchers in NLP fine-tuning and cloud-native deployment',
    ],
  },
  {
    id: 'bisag',
    role: 'Software Developer',
    company: 'BISAG-N',
    location: 'India',
    period: 'Jul 2021 - Jul 2024',
    icon: Briefcase,
    achievements: [
      'Architected Java full-stack applications with Spring Boot serving 50K+ daily users with 99.9% uptime',
      'Developed Python RESTful APIs (FastAPI/Flask) reducing feature rollout time by 30%',
      'Engineered real-time event-driven microservices with Kafka processing 1M+ events/day on AWS',
      'Implemented CI/CD with GitHub Actions delivering 50% faster deployments and 30% cost savings',
      'Implemented enterprise security with Spring Security, OAuth2, JWT reducing vulnerabilities by 60%',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24" data-testid="section-experience">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold font-heading gradient-text text-center mb-16" data-testid="text-experience-title">
          Experience
        </h2>
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp) => (
            <Card key={exp.id} className="backdrop-blur-sm p-6 md:p-8 hover-elevate" data-testid={`card-experience-${exp.id}`}>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg" data-testid={`icon-${exp.id}`}>
                  <exp.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground" data-testid={`text-role-${exp.id}`}>
                        {exp.role}
                      </h3>
                      <p className="text-primary font-medium" data-testid={`text-company-${exp.id}`}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground" data-testid={`text-period-${exp.id}`}>
                        {exp.period}
                      </p>
                      <p className="text-sm text-muted-foreground" data-testid={`text-location-${exp.id}`}>
                        {exp.location}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="text-muted-foreground flex items-start gap-3"
                        data-testid={`text-achievement-${exp.id}-${idx}`}
                      >
                        <span className="text-accent mt-1.5">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
