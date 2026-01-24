import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  iconAriaLabel?: string;
  valueAriaLabel?: string;
  className?: string;
}

/**
 * StatCard Component
 * 
 * Reusable card component for displaying statistics.
 * Fully accessible with ARIA labels.
 */
export const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  iconAriaLabel,
  valueAriaLabel,
  className,
}: StatCardProps) => {
  return (
    <Card className={className} role="region" aria-labelledby={`stat-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle 
          id={`stat-${title.toLowerCase().replace(/\s+/g, '-')}`}
          className="text-sm font-medium"
        >
          {title}
        </CardTitle>
        <Icon 
          className="h-4 w-4 text-muted-foreground" 
          aria-label={iconAriaLabel || `${title} icon`}
          aria-hidden={!iconAriaLabel}
        />
      </CardHeader>
      <CardContent>
        <div 
          className="text-2xl font-bold"
          aria-label={valueAriaLabel || `${title}: ${value}`}
        >
          {value}
        </div>
        {description && (
          <p className="text-xs text-muted-foreground" aria-hidden="true">
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
};
