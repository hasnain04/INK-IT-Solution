import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingDock } from './components/layout/FloatingDock';
import { ScrollManager } from './components/layout/ScrollManager';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { ServiceDetail } from './pages/ServiceDetail';
import { AiSolutions } from './pages/AiSolutions';
import { Work } from './pages/Work';
import { DesignPortfolio } from './pages/DesignPortfolio';
import { CaseStudy } from './pages/CaseStudy';
import { About } from './pages/About';
import { Team } from './pages/Team';
import { TeamMemberProfile } from './pages/TeamMemberProfile';
import { Gallery } from './pages/Gallery';
import { Insights } from './pages/Insights';
import { Article } from './pages/Article';
import { Contact } from './pages/Contact';
import { Quote } from './pages/Quote';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { Careers } from './pages/Careers';
import { CareerPosition } from './pages/CareerPosition';
import { Reviews } from './pages/Reviews';
import { ReviewsProvider } from './contexts/ReviewsContext';
import { SoundProvider } from './contexts/SoundContext';
import { Training } from './pages/Training';
import { CourseDetail } from './pages/CourseDetail';
import { Enroll } from './pages/Enroll';
import { PaymentResult } from './pages/PaymentResult';
import { Apps } from './pages/Apps';

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
       <SoundProvider>
       <ReviewsProvider>
        <ScrollManager />
        {/* Bottom padding on phones keeps the footer clear of the fixed tab bar. */}
        <div className="min-h-screen w-full bg-ink pb-[calc(4rem+env(safe-area-inset-bottom))] font-sans text-cloud md:pb-0">
          <Navbar />
          <main id="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/training" element={<Training />} />
              <Route path="/training/enroll" element={<Enroll />} />
              <Route path="/training/payment" element={<PaymentResult />} />
              <Route path="/apps" element={<Apps />} />
              <Route path="/training/:slug" element={<CourseDetail />} />
              <Route path="/ai-solutions" element={<AiSolutions />} />
              <Route path="/work" element={<Work />} />
              <Route path="/portfolio" element={<DesignPortfolio />} />
              <Route path="/work/:slug" element={<CaseStudy />} />
              <Route path="/team" element={<Team />} />
              <Route path="/team/:slug" element={<TeamMemberProfile />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/about" element={<About />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/insights/:slug" element={<Article />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/careers/:slug" element={<CareerPosition />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/quote" element={<Quote />} />
              <Route path="/privacy" element={<Legal kind="privacy" />} />
              <Route path="/terms" element={<Legal kind="terms" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <FloatingDock />
        </div>
       </ReviewsProvider>
       </SoundProvider>
      </MotionConfig>
    </BrowserRouter>);

}