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
                I'm a <strong className="text-foreground">Full-Stack Software Engineer</strong> with 3+ years of
                experience building scalable, cloud-native systems across AWS, Azure, and GCP. I specialize in designing
                and deploying <strong className="text-foreground">microservices architectures</strong> using Java Spring
                Boot, Python, and modern DevOps practices.
              </p>
              <p data-testid="text-about-p2">
                Currently pursuing my <strong className="text-foreground">Master's in Information Science (Machine Learning)</strong> at
                the University of Arizona, I combine deep technical expertise with cutting-edge AI/ML research. My work
                spans from real-time event processing with Kafka and Flink to deploying production ML models with
                sub-50ms inference latency.
              </p>
              <p data-testid="text-about-p3">
                I'm passionate about leveraging <strong className="text-foreground">GenAI and LLMs</strong> to enhance
                automation and build intelligent systems. Whether it's architecting cloud infrastructure, optimizing
                database performance, or implementing advanced AI pipelines, I bring a proven track record of delivering
                high-impact solutions.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
