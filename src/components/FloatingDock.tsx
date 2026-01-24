import { motion } from 'framer-motion';
import { memo, useMemo } from 'react';
import { getDockItems } from '@/data/navigation';

/**
 * FloatingDock Component
 * 
 * Floating navigation dock with social media and contact links.
 * Features smooth animations and tooltips on hover.
 * 
 * @returns Floating dock navigation component
 */
const FloatingDock = memo(() => {
  const dockItems = useMemo(() => getDockItems(), []);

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
          whileHover={{ scale: 1.15, y: -4 }}
          whileTap={{ scale: 0.95 }}
          className="dock-item-premium group relative"
        >
          {item.icon}
          
          {/* Tooltip */}
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs font-medium bg-card border border-border rounded-lg whitespace-nowrap pointer-events-none shadow-xl"
          >
            {item.label}
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-card border-r border-b border-border rotate-45" />
          </motion.span>
        </motion.a>
      ))}
    </motion.nav>
  );
});

FloatingDock.displayName = 'FloatingDock';

export default FloatingDock;
