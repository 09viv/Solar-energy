import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { AboutPage } from '../pages/AboutPage';
import { CommercialSolarPage } from '../pages/CommercialSolarPage';
import { ContactPage } from '../pages/ContactPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PrivacyPolicyPage } from '../pages/PrivacyPolicyPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ResidentialSolarPage } from '../pages/ResidentialSolarPage';
import { TermsPage } from '../pages/TermsPage';

export function AppRoutes() {
  return (
    <MainLayout>
      {({ openQuoteModal }) => (
        <Routes>
          <Route path="/" element={<HomePage onOpenQuote={openQuoteModal} />} />
          <Route
            path="/about"
            element={<AboutPage onOpenQuote={openQuoteModal} />}
          />
          <Route
            path="/residential-solar"
            element={<ResidentialSolarPage onOpenQuote={openQuoteModal} />}
          />
          <Route
            path="/commercial-solar"
            element={<CommercialSolarPage onOpenQuote={openQuoteModal} />}
          />
          <Route
            path="/projects"
            element={<ProjectsPage onOpenQuote={openQuoteModal} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </MainLayout>
  );
}
