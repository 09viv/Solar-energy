import { Info } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface DemoBadgeProps {
  label?: string;
}

export function DemoBadge({ label = 'Sample / Demo Content' }: DemoBadgeProps) {
  return (
    <Badge variant="demo" className="font-medium">
      <Info className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
      <span>{label}</span>
    </Badge>
  );
}
