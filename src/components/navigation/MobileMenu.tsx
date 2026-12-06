import { useEffect, useState } from 'react';
import { ChevronDown, Sparkles, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '../../constants/navigation';
import { Logo } from '../common/Logo';
import { Button } from '../ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenQuote: () => void;
}

export function MobileMenu({ isOpen, onClose, onOpenQuote }: MobileMenuProps) {
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-brand-dark/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-elevated flex flex-col justify-between p-6 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-brand-border">
            <Logo variant="dark" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 rounded-xl text-brand-muted hover:text-brand-dark hover:bg-brand-bg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-5 space-y-1.5">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = expandedGroup === item.label;

              return (
                <div key={item.label} className="rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex-1 px-3.5 py-3 text-base font-semibold rounded-xl transition-colors ${
                          isActive
                            ? 'text-brand-green bg-brand-green-light/70'
                            : 'text-brand-dark hover:bg-brand-bg'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                    {hasChildren && (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={`Expand ${item.label}`}
                        onClick={() =>
                          setExpandedGroup(isExpanded ? null : item.label)
                        }
                        className="p-3 text-brand-muted hover:text-brand-green"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {hasChildren && isExpanded && (
                    <div className="pl-4 pr-2 pb-2 space-y-1">
                      {item.children?.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to}
                          onClick={onClose}
                          className="block px-3 py-2 rounded-lg text-sm font-medium text-brand-text hover:text-brand-green hover:bg-brand-green-light/50"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-brand-border space-y-3">
          <Button
            variant="secondary"
            size="lg"
            fullWidth
            rightIcon={<Sparkles className="w-4 h-4" aria-hidden="true" />}
            onClick={() => {
              onClose();
              onOpenQuote();
            }}
          >
            Get Free Quote
          </Button>
          <p className="text-xs text-center text-brand-muted">
            Clean Rooftop Solar • Phase 1 Frontend Preview
          </p>
        </div>
      </div>
    </div>
  );
}
