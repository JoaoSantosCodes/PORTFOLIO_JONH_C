import { Link, useLocation } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import { memo } from 'react';

/**
 * Breadcrumbs Component
 * 
 * Navigation breadcrumbs showing the current page path.
 * Improves UX and SEO.
 * 
 * @returns Breadcrumb navigation
 */
const Breadcrumbs = memo(() => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Don't show breadcrumbs on home page
  if (pathnames.length === 0) {
    return null;
  }

  const getBreadcrumbName = (path: string) => {
    const names: Record<string, string> = {
      blog: 'Blog',
    };
    return names[path] || path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <nav
      className="flex items-center gap-2 text-sm text-muted-foreground mb-6"
      aria-label="Breadcrumb"
    >
      <Link
        to="/"
        className="hover:text-foreground transition-colors flex items-center gap-1"
        aria-label="Voltar para o início"
      >
        <Home size={16} />
        <span className="sr-only">Início</span>
      </Link>
      
      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;

        return (
          <div key={to} className="flex items-center gap-2">
            <ChevronRight size={14} className="text-muted-foreground" aria-hidden="true" />
            {isLast ? (
              <span className="text-foreground font-medium" aria-current="page">
                {getBreadcrumbName(value)}
              </span>
            ) : (
              <Link
                to={to}
                className="hover:text-foreground transition-colors"
              >
                {getBreadcrumbName(value)}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
});

Breadcrumbs.displayName = 'Breadcrumbs';

export default Breadcrumbs;
