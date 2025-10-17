import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BookOpen, Github } from 'lucide-react';

export default function ResearchSection() {
  return (
    <section id="research" className="py-24" data-testid="section-research">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold font-heading gradient-text text-center mb-16" data-testid="text-research-title">
          Research Experience
        </h2>
        <div className="max-w-5xl mx-auto">
          <Card className="backdrop-blur-sm p-6 md:p-8 hover-elevate" data-testid="card-research">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg" data-testid="icon-research">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2" data-testid="text-research-title-item">
                  Analyzing Online Joke Comment Behavior
                </h3>
                <p className="text-sm text-muted-foreground mb-3" data-testid="text-research-advisor">
                  Advisor: Prof. Meaghan Wetherell
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {['BERT', 'Python', 'Azure', 'Pandas', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'NLP'].map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs" data-testid={`badge-research-tech-${tech}`}>
                      {tech}
                    </Badge>
                  ))}
                </div>
                <ul className="space-y-2 mb-4">
                  <li className="text-muted-foreground flex items-start gap-3" data-testid="text-research-point-1">
                    <span className="text-accent mt-1.5">•</span>
                    <span>
                      Analyzed 100K+ YouTube comments using a BERT-powered NLP pipeline to classify sentiment and policy-related
                      discourse. Achieved &gt;90% classification accuracy, benchmarking against traditional ML models with detailed
                      precision, recall, F1-score, and confusion matrix evaluation
                    </span>
                  </li>
                  <li className="text-muted-foreground flex items-start gap-3" data-testid="text-research-point-2">
                    <span className="text-accent mt-1.5">•</span>
                    <span>
                      Developed automated data preprocessing and feature engineering workflows (tokenization, lemmatization,
                      stop-word removal) for scalable, reproducible experiments
                    </span>
                  </li>
                  <li className="text-muted-foreground flex items-start gap-3" data-testid="text-research-point-3">
                    <span className="text-accent mt-1.5">•</span>
                    <span>
                      Built interactive visual analytics dashboards (Matplotlib + Seaborn) to surface audience sentiment trends and
                      insights for researchers and policymakers
                    </span>
                  </li>
                  <li className="text-muted-foreground flex items-start gap-3" data-testid="text-research-point-4">
                    <span className="text-accent mt-1.5">•</span>
                    <span>
                      Deployed the pipeline on Microsoft Azure (VMs + Blob Storage) to efficiently manage large-scale datasets,
                      enabling faster experimentation and reproducible cloud-based workflows
                    </span>
                  </li>
                  <li className="text-muted-foreground flex items-start gap-3" data-testid="text-research-point-5">
                    <span className="text-accent mt-1.5">•</span>
                    <span>
                      Collaborated with a cross-functional team of researchers and data engineers, improving model interpretability
                      and aligning outcomes with stakeholder needs for actionable policy recommendations
                    </span>
                  </li>
                </ul>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="hover-elevate"
                  data-testid="button-github-research"
                >
                  <a href="https://github.com/SiddheshwarSinghNegi/Analyzing-Online-Joke-Comment-Behavior" target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    View Research Code
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
