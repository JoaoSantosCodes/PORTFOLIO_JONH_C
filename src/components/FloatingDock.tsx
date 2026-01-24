import { motion } from 'framer-motion';
import { FileDown, Linkedin, Github, Youtube, Mail } from 'lucide-react';

interface DockItem {
  icon: React.ReactNode;
  label: string;
  href: string;
}

const dockItems: DockItem[] = [
  { icon: <FileDown size={20} />, label: 'Download CV', href: '/cv.pdf' },
  { icon: <Linkedin size={20} />, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: <Github size={20} />, label: 'GitHub', href: 'https://github.com' },
  { icon: <Youtube size={20} />, label: 'YouTube', href: 'https://youtube.com' },
  { icon: <Mail size={20} />, label: 'E-mail', href: 'mailto:contato@exemplo.com' },
];

const FloatingDock = () => {
  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.6, ease: 'easeOut' }}
      className="floating-dock-premium"
    >
      {dockItems.map((item, index) => (
        <motion.a
          key={item.label}
          href={item.href}
          target={item.href.startsWith('http') || item.href.startsWith('mailto') ? '_blank' : undefined}
          rel={item.href.startsWith('http') || item.href.startsWith('mailto') ? 'noopener noreferrer' : undefined}
          aria-label={item.label}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 + index * 0.1 }}
          className="dock-item-premium group relative"
        >
          {item.icon}
          
          {/* Tooltip */}
          <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs font-medium bg-card border border-border rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap pointer-events-none shadow-xl">
            {item.label}
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-card border-r border-b border-border rotate-45" />
          </span>
        </motion.a>
      ))}
    </motion.nav>
  );
};

export default FloatingDock;
