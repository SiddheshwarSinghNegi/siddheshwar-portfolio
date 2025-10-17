import { Card } from '@/components/ui/card';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-background/90" data-testid="section-about">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold font-heading gradient-text text-center mb-16" data-testid="text-about-title">
          About Me
        </h2>
        <div className="max-w-5xl mx-auto">
          <Card className="backdrop-blur-sm p-8 hover-elevate" data-testid="card-about">
            <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
              <p data-testid="text-about-p1">
                I'm Siddheshwar Singh Negi, a <strong className="text-foreground">Software Engineer and AI Researcher</strong> passionate about building scalable, intelligent, and secure systems that power real-world impact. My core expertise lies in <strong className="text-foreground">backend engineering, distributed microservices, and AI/ML system integration</strong>, where I specialize in taking ideas from prototypes to production-ready systems running at scale.
              </p>
              <p data-testid="text-about-p2">
                I thrive at the intersection of software engineering and machine learning, blending architectural rigor with applied AI to deliver measurable results. My experience spans <strong className="text-foreground">Java (Spring Boot) and Python (FastAPI/Flask)</strong> ecosystems, Kafka-based event-driven pipelines, Kubernetes orchestration, and cloud platforms like AWS and Azure. I'm driven by the challenge of optimizing complex pipelines — reducing latency, improving throughput, and ensuring every service I build is resilient, observable, and cost-efficient.
              </p>
              <p data-testid="text-about-p3">
                Currently, as a <strong className="text-foreground">Researcher at the University of Arizona</strong>, I architected and validated an LLM-driven multimodal pipeline for humor and sarcasm detection using BERT, DeBERTa-v3, LLaMA-3, and Mistral models, achieving 85–90% F1 while outperforming GPT-4 baselines. I deployed these systems as cloud-native streaming services (Kafka, Flink, Ray Serve, Prometheus, MLflow) capable of sub-50 ms inference with live bias and fairness evaluation. I also mentor junior researchers in NLP fine-tuning, MLOps, and data-driven experimentation, fostering reproducibility and automation in AI workflows.
              </p>
              <p data-testid="text-about-p4">
                Before that, as a <strong className="text-foreground">Software Developer at BISAG-N</strong> (Ministry of Electronics & IT, India), I built Spring Boot + React microservices serving 50K+ daily users, engineered Kafka-based pipelines processing over 1M+ events/day, and automated CI/CD pipelines with GitHub Actions and AWS CloudWatch, achieving 50% faster deployments and 30% lower infra cost. I also led initiatives for security hardening (OAuth2, JWT, RBAC, OWASP), boosting system reliability and compliance.
              </p>
              <p data-testid="text-about-p5">
                I hold a <strong className="text-foreground">Master's in Information Science (Machine Learning specialization)</strong> from the University of Arizona (GPA 3.9/4.0), where I combine academic depth with practical engineering. My work emphasizes reliability, performance profiling, clean architecture, and observability, all driven by a commitment to deliver high-impact, production-grade solutions.
              </p>
              <p data-testid="text-about-p6">
                When I'm not coding or optimizing systems, I enjoy exploring data-driven design patterns, mentoring peers, and pushing the boundaries of what's possible in edge-cloud AI, microservices reliability, and real-time analytics. I believe in engineering as both a <strong className="text-foreground">craft and a responsibility</strong> — to make technology scalable, trustworthy, and impactful.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
