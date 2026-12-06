import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '../../constants/navigation';

interface DesktopNavProps {
  isTransparentHero: boolean;
}

export function DesktopNav({ isTransparentHero }: DesktopNavProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
      {PRIMARY_NAV_ITEMS.map((item) => {
        const hasChildren = Boolean(item.children && item.children.length > 0);
        const isDropdownOpen = openDropdown === item.label;
        const isCurrentSection =
          item.to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.to);

        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
            onMouseLeave={() => hasChildren && setOpenDropdown(null)}
          >
            <div className="flex items-center">
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => {
                  const active = isActive || isCurrentSection;
                  if (isTransparentHero) {
                    return `inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow ${
                      active
                        ? 'text-brand-yellow font-semibold bg-white/10'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`;
                  }
                  return `inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green ${
                    active
                      ? 'text-brand-green font-semibold bg-brand-green-light/70'
                      : 'text-brand-text hover:text-brand-green hover:bg-brand-green-light/40'
                  }`;
                }}
              >
                <span>{item.label}</span>
              </NavLink>
              {hasChildren && (
                <button
                  type="button"
                  aria-label={`Toggle ${item.label} submenu`}
                  aria-expanded={isDropdownOpen}
                  onClick={() =>
                    setOpenDropdown(isDropdownOpen ? null : item.label)
                  }
                  className={`p-1 -ml-1 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow ${
                    isTransparentHero
                      ? 'text-white/80 hover:text-white'
                      : 'text-brand-muted hover:text-brand-green'
                  }`}
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>

            {hasChildren && isDropdownOpen && (
              <div
                className="absolute left-0 top-full pt-2 w-72 z-50 animate-fade-in"
                role="menu"
              >
                <div className="rounded-2xl bg-white shadow-elevated border border-brand-border p-2 space-y-1">
                  {item.children?.map((child) => (
                    <Link
                      key={child.label}
                      to={child.to}
                      role="menuitem"
                      onClick={() => setOpenDropdown(null)}
                      className="block rounded-xl px-3.5 py-2.5 hover:bg-brand-green-light/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
                    >
                      <span className="block text-sm font-semibold text-brand-dark">
                        {child.label}
                      </span>
                      {child.description && (
                        <span className="block text-xs text-brand-muted mt-0.5 leading-snug">
                          {child.description}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
