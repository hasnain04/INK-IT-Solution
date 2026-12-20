import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFound() {
  usePageMeta('Page not found', 'The page you were looking for could not be found.');
  return (
    <div className="min-h-[70vh]">
      <PageHero
        eyebrow="404"
        title="This Idea Hasn't Been Built Yet."
        description="The page you were looking for doesn't exist or has moved. Let's get you back on track."
        actions={
        <>
            <Button to="/" size="lg" trailingIcon={<ArrowRightIcon className="h-4 w-4" />}>
              Back to home
            </Button>
            <Button to="/contact" size="lg" variant="secondary">
              Contact us
            </Button>
          </>
        } />
      
    </div>);

}