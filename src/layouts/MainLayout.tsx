import { useState, type ReactNode } from 'react';
import { BackToTop } from '../components/common/BackToTop';
import { QuoteModal } from '../components/common/QuoteModal';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';

interface MainLayoutProps {
  children: (props: { openQuoteModal: (source?: string) => void }) => ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSource, setQuoteSource] = useState('navbar-cta');

  const openQuoteModal = (source = 'navbar-cta') => {
    setQuoteSource(source);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text overflow-x-hidden">
      <Navbar onOpenQuote={() => openQuoteModal('navbar-cta')} />

      <main className="flex-1">
        {children({ openQuoteModal })}
      </main>

      <Footer />
      <BackToTop />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        source={quoteSource}
      />
    </div>
  );
}
