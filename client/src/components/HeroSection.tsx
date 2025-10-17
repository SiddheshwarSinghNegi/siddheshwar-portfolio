import { useState, useEffect } from 'react';
import { Github, Linkedin, FileDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const metrics = [
  '10M+ daily events processed',
  '99.9%+ uptime on production services',
  '< 50 ms inference for real-time AI',
  '1M+ events/day Kafka microservices',
];

export default function HeroSection() {
  const [currentMetric, setCurrentMetric] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMetric((prev) => (prev + 1) % metrics.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-accent text-sm font-medium tracking-wider uppercase" data-testid="text-subtitle">
                Software Engineer • AI Researcher
              </span>
              <h1 className="text-5xl md:text-7xl font-bold font-heading" data-testid="text-hero-title">
                <span className="text-foreground">Siddheshwar</span>
                <br />
                <span className="gradient-text">Singh Negi</span>
              </h1>
              <p className="text-xl text-muted-foreground" data-testid="text-hero-description">
                I build scalable, secure, and intelligent systems—cloud-native microservices, real-time analytics,
                and production ML.
              </p>
              <div className="flex items-center gap-3 h-8" data-testid="container-metrics">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <p className="text-accent font-medium" data-testid="text-metric">
                  {metrics[currentMetric]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                className="bg-gradient-to-r from-primary to-accent hover:scale-105 transition-transform"
                data-testid="button-download-resume"
              >
                <a href="/assets/Siddheshwar_Singh_Negi_Resume.pdf" download>
                  <FileDown className="w-5 h-5 mr-2" />
                  Download Resume
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-2 border-primary hover:bg-primary/10"
                data-testid="button-github"
              >
                <a href="https://github.com/SiddheshwarSinghNegi" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5 mr-2" />
                  GitHub
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-2 border-accent hover:bg-accent/10"
                data-testid="button-linkedin"
              >
                <a
                  href="https://www.linkedin.com/in/siddheshwar-singh-negi-646aba265"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </a>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground" data-testid="text-job-status">
              Open to Software Engineer roles (Backend, Full-Stack, AI-integrated).
            </p>
          </div>

          <div className="relative flex justify-center md:justify-end" data-testid="container-profile-image">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-3xl blur-2xl opacity-40" />
            <img
              src="/profile.jpg"
              alt="Siddheshwar Singh Negi"
              className="relative rounded-3xl border-4 border-primary/30 shadow-2xl w-72 md:w-80 object-cover"
              data-testid="img-profile"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
