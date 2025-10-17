import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

const contactInfo = [
  {
    id: 'email',
    icon: Mail,
    label: 'Email',
    value: 'siddheshwar.negi@gmail.com',
    href: 'mailto:siddheshwar.negi@gmail.com',
  },
  {
    id: 'phone',
    icon: Phone,
    label: 'Phone',
    value: '+1-520-609-8412',
    href: 'tel:+15206098412',
  },
  {
    id: 'linkedin',
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: 'https://www.linkedin.com/in/siddheshwar-singh-negi-646aba265',
  },
  {
    id: 'github',
    icon: Github,
    label: 'GitHub',
    value: 'View Repositories',
    href: 'https://github.com/SiddheshwarSinghNegi?tab=repositories',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-background to-background/90" data-testid="section-contact">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold font-heading gradient-text text-center mb-16" data-testid="text-contact-title">
          Get In Touch
        </h2>
        <div className="max-w-4xl mx-auto">
          <Card className="backdrop-blur-sm p-8" data-testid="card-contact">
            <p className="text-center text-muted-foreground mb-8 text-lg" data-testid="text-contact-intro">
              I'm actively seeking Software Engineer roles in Backend, Full-Stack, and AI-integrated positions. Let's
              connect and discuss how I can contribute to your team!
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {contactInfo.map((contact) => (
                <Button
                  key={contact.id}
                  asChild
                  variant="outline"
                  className="h-auto py-4 px-6 justify-start hover-elevate"
                  data-testid={`button-contact-${contact.id}`}
                >
                  <a href={contact.href} target={contact.id === 'linkedin' || contact.id === 'github' ? '_blank' : undefined} rel={contact.id === 'linkedin' || contact.id === 'github' ? 'noopener noreferrer' : undefined}>
                    <div className="flex items-center gap-4 w-full">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <contact.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-muted-foreground">{contact.label}</p>
                        <p className="font-medium text-foreground">{contact.value}</p>
                      </div>
                    </div>
                  </a>
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
