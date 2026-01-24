import { Link } from 'react-router-dom';
import { Home, BookOpen, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Navigation Component
 * 
 * Main navigation menu for the site.
 * 
 * @returns Navigation component
 */
const Navigation = () => {
  const navItems = [
    { path: '/', label: 'Início', icon: Home },
    { path: '/blog', label: 'Blog', icon: BookOpen },
    { path: '#contact', label: 'Contato', icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="font-serif text-xl text-gold-gradient hover:text-gold-light transition-colors"
            aria-label="Voltar para o início"
          >
            Jonh C.
          </Link>

          <div className="flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              if (item.path.startsWith('#')) {
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </a>
                );
              }
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
