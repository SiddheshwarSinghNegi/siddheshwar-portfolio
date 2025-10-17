import { useState, useEffect } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-xl shadow-xl border-b border-border' : 'bg-transparent'
      }`}
      data-testid="nav-main"
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <a
            href="#home"
            className="text-2xl font-bold font-heading gradient-text"
            data-testid="link-logo"
          >
            SSN
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-muted-foreground hover:text-accent transition-colors"
                data-testid={`link-nav-${item.id}`}
              >
                {item.label}
              </a>
            ))}
            <Button
              asChild
              variant="default"
              className="bg-gradient-to-r from-primary to-accent hover:scale-105 transition-transform"
              data-testid="button-resume"
            >
              <a href="/assets/Siddheshwar_Singh_Negi_Resume.pdf" download>
                <FileDown className="w-4 h-4 mr-2" />
                Resume
              </a>
            </Button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-foreground"
            aria-label="Toggle menu"
            data-testid="button-menu-toggle"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border" data-testid="menu-mobile">
          <div className="container mx-auto px-6 py-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsMenuOpen(false)}
                className="block py-2 text-muted-foreground hover:text-accent transition-colors"
                data-testid={`link-mobile-${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
