import { useState } from 'react';
import { Menu, Sparkles } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { Logo } from '../common/Logo';
import { DesktopNav } from '../navigation/DesktopNav';
import { MobileMenu } from '../navigation/MobileMenu';
import { Button } from '../ui/Button';

interface NavbarProps {
  onOpenQuote: () => void;
}

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollY = useScrollPosition();
  const { pathname } = useLocation();

  const isHomePage = pathname === '/';
  const isScrolled = scrollY > 36;
  const isTransparentHero = isHomePage && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isTransparentHero
            ? 'bg-gradient-to-b from-brand-dark/80 via-brand-dark/45 to-transparent py-3.5'
            : 'bg-white/95 backdrop-blur-md shadow-soft border-b border-brand-border/80 py-2.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Logo variant={isTransparentHero ? 'light' : 'dark'} />

          <DesktopNav isTransparentHero={isTransparentHero} />

          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={onOpenQuote}
              rightIcon={<Sparkles className="w-3.5 h-3.5" aria-hidden="true" />}
              className="hidden sm:inline-flex"
            >
              Get Free Quote
            </Button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden p-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow ${
                isTransparentHero
                  ? 'text-white bg-white/10 hover:bg-white/20'
                  : 'text-brand-dark bg-brand-bg hover:bg-brand-green-light'
              }`}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenQuote={onOpenQuote}
      />
    </>
  );
}
