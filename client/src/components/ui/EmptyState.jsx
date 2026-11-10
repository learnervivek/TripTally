import React from 'react';
import { Compass, MapPin, Receipt, Users, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';
import Button from './Button';

export function EmptyState({
  icon: Icon = Compass,
  title = 'No items found',
  description = 'Get started by creating your first entry.',
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 sm:p-12 rounded-2xl border border-dashed border-ivory-300 bg-white/70 max-w-lg mx-auto',
        className
      )}
    >
      <div className="w-12 h-12 rounded-xl bg-forest-50 border border-forest-100/80 flex items-center justify-center text-forest-700 mb-4 shadow-soft-sm">
        <Icon className="w-6 h-6" />
      </div>

      <h3 className="text-lg font-bold text-charcoal-900 font-display">
        {title}
      </h3>

      <p className="text-sm text-charcoal-400 mt-1.5 max-w-sm">
        {description}
      </p>

      {actionLabel && onAction && (
        <div className="mt-6">
          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export default EmptyState;
