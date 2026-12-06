import { ArrowLeft, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found | Solar Source');

  return (
    <section className="pt-32 pb-24 bg-brand-bg min-h-[70vh] flex items-center">
      <div className="max-w-xl mx-auto px-4 text-center space-y-6">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-brand-green-light text-brand-green flex items-center justify-center">
          <Sun className="w-8 h-8" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-bold uppercase tracking-wider text-brand-green">
            404 Error
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-dark">
            Page Not Found
          </h1>
          <p className="text-brand-muted">
            The page you are looking for does not exist or may have moved.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-green text-white font-semibold hover:bg-brand-green-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>
      </div>
    </section>
  );
}
