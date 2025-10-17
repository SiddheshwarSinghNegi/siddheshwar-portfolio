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
      'Architected and validated a scalable humor/joke comment detection system on YouTube data with 150K+ samples; fine-tuned BERT & DeBERTa-v3 with class-imbalance handling to achieve 85-90% F1 and benchmarked against GPT-4 zero-shot baselines for robustness',
      'Designed and implemented a next-gen, context-aware multimodal pipeline by combining comment text, video captions, reply-thread context, and timestamps, leveraging LoRA-tuned LLMs (LLAMA-3, Mistral) + Hugging Face PEFT to enhance sarcasm/irony detection by an estimated additional 5-8% F1',
      'Deployed and tested a streaming, cloud-ready analytics platform using Kafka, Flink, FastAPI, Ray Serve, Prometheus/Grafana, and MLflow/W&B, enabling live evaluation, bias/fairness audits, and sub-50 ms inference latency for production deployment',
      'Engineered scalable data processing pipelines using Hive and Spark to improve data availability for model training and analytics, aligning with best practices in designing and implementing robust data solutions',
      'Mentored junior researchers in NLP fine-tuning, cloud-native deployment, and data-driven evaluation while refining development processes and automation strategies to accelerate onboarding and boost team productivity',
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
      'Architected and deployed Java full-stack applications with Spring Boot, Hibernate, PostgreSQL, and React, serving 50K+ daily active users with 99.9% uptime while improving code maintainability by 40% through clean architecture and design patterns',
      'Developed and integrated Python-based RESTful APIs (FastAPI/Flask) alongside Java Spring Boot microservices, reducing feature rollout time by 30% and showcasing strong object-oriented programming capabilities',
      'Engineered and tested real-time event-driven microservices with Apache Kafka on AWS (EC2, RDS, S3), processing 1M+ events/day, reducing latency by 35% and increasing throughput by 25% to support large-scale data ingestion',
      'Optimized and automated cloud-native pipelines containerized with Docker and Kubernetes, implementing CI/CD with GitHub Actions and AWS CloudWatch to deliver 50% faster deployments and achieve 30% infrastructure cost savings',
      'Implemented robust enterprise-grade security measures using Spring Security, OAuth2, JWT, RBAC, and AWS Identity integrations, reducing vulnerabilities by 60% in penetration tests and ensuring adherence to OWASP standards',
      'Implemented automated testing pipelines using JUnit and PyTest, improving release reliability and reducing bugs by 25%',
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
