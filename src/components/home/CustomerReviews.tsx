import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, PenLineIcon } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { ReviewCard } from '../reviews/ReviewCard';
import { RatingSummary } from '../reviews/RatingSummary';
import { ReviewFormDialog } from '../reviews/ReviewFormDialog';
import { useReviews } from '../../contexts/ReviewsContext';

export function CustomerReviews() {
  const { reviews } = useReviews();
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [writing, setWriting] = useState(false);
  const closeWriting = useCallback(() => setWriting(false), []);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update, reviews.length]);

  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector('li');
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.clientWidth + 20), behavior: 'smooth' });
  };

  const arrow =
  'flex h-12 w-12 items-center justify-center rounded-full border border-electric/40 text-cloud transition-[border-color,background-color,opacity] duration-200 ease-out hover:border-electric hover:bg-electric/10 disabled:cursor-not-allowed disabled:opacity-35';

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-ink-2 py-20 md:py-28"
      aria-labelledby="reviews-title"
      style={{ backgroundImage: 'radial-gradient(ellipse 50% 60% at 100% 0%, rgba(242,106,33,0.08), transparent 70%)' }}>
      
      <Container className="relative">
        <SectionHeading
          eyebrow="Customer reviews"
          title={
          <span id="reviews-title">
              Trusted by Clients. <span className="text-gradient">Driven by Results.</span>
            </span>
          }
          description="Every successful project begins with a strong partnership. Discover what our clients say about working with INK IT SOLUTION."
          aside={
          <div className="hidden gap-2 self-start md:flex lg:self-end">
              <button type="button" onClick={() => scroll(-1)} disabled={atStart} aria-label="Previous reviews" className={arrow}>
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => scroll(1)} disabled={atEnd} aria-label="Next reviews" className={arrow}>
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>
          } />
        

        <div className="mt-10 flex flex-col gap-6 border-y border-ink-line py-6 md:flex-row md:items-center md:justify-between">
          <RatingSummary compact />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => setWriting(true)} className="w-full sm:w-auto" trailingIcon={<PenLineIcon className="h-4 w-4" />}>
              Write a Review
            </Button>
            <Button to="/reviews" variant="secondary" className="w-full sm:w-auto" trailingIcon={<ArrowRightIcon className="h-4 w-4" />}>
              See All Reviews
            </Button>
          </div>
        </div>

        <ul
          ref={track}
          onScroll={update}
          aria-label="Customer reviews"
          className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 md:mx-0 md:px-0">
          
          {reviews.map((review) =>
          <li key={review.id} className="w-[86%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
              <ReviewCard review={review} />
            </li>
          )}
        </ul>
      </Container>

      <ReviewFormDialog open={writing} onClose={closeWriting} />
    </section>);

}