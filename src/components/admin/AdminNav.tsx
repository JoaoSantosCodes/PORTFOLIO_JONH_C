import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Settings,
  Mail,
  Users,
  MessageSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const items: { to: string; label: string; icon: React.ReactNode }[] = [
  { to: '/admin', label: 'Posts', icon: <LayoutDashboard className="w-4 h-4" /> },
  { to: '/admin/site', label: 'Configurações', icon: <Settings className="w-4 h-4" /> },
  { to: '/admin/contact-messages', label: 'Mensagens', icon: <Mail className="w-4 h-4" /> },
  { to: '/admin/newsletter', label: 'Newsletter', icon: <Users className="w-4 h-4" /> },
  { to: '/admin/comments', label: 'Comentários', icon: <MessageSquare className="w-4 h-4" /> },
];

/**
 * Admin horizontal navigation: all sections the admin can manage.
 */
export default function AdminNav() {
  return (
    <nav className="flex flex-wrap gap-1 border-b border-border pb-2 mb-4" aria-label="Áreas do painel">
      {items.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/admin'}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary/10 text-primary border border-primary/20'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            )
          }
        >
          {icon}
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
