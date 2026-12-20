import React, { useCallback, useMemo, useState } from 'react';
import { ChevronDownIcon, PenLineIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { ReviewCard } from '../components/reviews/ReviewCard';
import { RatingSummary } from '../components/reviews/RatingSummary';
import { ReviewFormDialog } from '../components/reviews/ReviewFormDialog';
import { useReviews } from '../contexts/ReviewsContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { cn } from '../utils/cn';

type RatingFilter = 'All' | '5' | '4' | '3-';
type Sort = 'newest' | 'highest' | 'lowest';

const filters: {value: RatingFilter;label: string;}[] = [
{ value: 'All', label: 'All ratings' },
{ value: '5', label: '5 stars' },
{ value: '4', label: '4 stars' },
{ value: '3-', label: '3 & below' }];


export function Reviews() {
  usePageMeta('Client Reviews', 'Read reviews and ratings from INK IT Solution clients — or share your own experience.');
  const { reviews } = useReviews();
  const [filter, setFilter] = useState<RatingFilter>('All');
  const [sort, setSort] = useState<Sort>('newest');
  const [writing, setWriting] = useState(false);
  const closeWriting = useCallback(() => setWriting(false), []);

  const visible = useMemo(() => {
    const matching = reviews.filter((review) => {
      const rating = review.rating ?? 0;
      if (filter === '5') return rating === 5;
      if (filter === '4') return rating === 4;
      if (filter === '3-') return rating <= 3;
      return true;
    });
    return [...matching].sort((a, b) => {
      if (sort === 'highest') return (b.rating ?? 0) - (a.rating ?? 0);
      if (sort === 'lowest') return (a.rating ?? 0) - (b.rating ?? 0);
      return (b.date ?? '').localeCompare(a.date ?? '');
    });
  }, [reviews, filter, sort]);

  return (
    <>
      <PageHero
        eyebrow="Client reviews"
        title="Trusted by Clients. Driven by Results."
        description="Honest feedback from the businesses we work with. Worked with us? We'd love to hear how it went."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Client Reviews', to: '/reviews' }]
        }
        actions={
        <Button size="lg" onClick={() => setWriting(true)} trailingIcon={<PenLineIcon className="h-4 w-4" />}>
            Write a Review
          </Button>
        } />
      

      <section className="pb-20 md:pb-28" aria-label="All reviews">
        <Container>
          <div className="rounded-[24px] border border-ink-line bg-ink-2 p-6 md:p-10">
            <RatingSummary />
          </div>

          <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 md:mx-0 md:px-0" role="group" aria-label="Filter by rating">
              <ul className="flex w-max gap-2">
                {filters.map((item) => {
                  const active = filter === item.value;
                  return (
                    <li key={item.value}>
                      <button
                        type="button"
                        onClick={() => setFilter(item.value)}
                        aria-pressed={active}
                        className={cn(
                          'flex h-11 items-center whitespace-nowrap rounded-full border px-4 text-[14px] transition-colors duration-200 ease-out md:h-10',
                          active ? 'border-transparent bg-brand-gradient font-medium text-umber' : 'border-ink-line text-cloud hover:border-electric/50'
                        )}>
                        
                        {item.label}
                      </button>
                    </li>);

                })}
              </ul>
            </div>
            <label className="flex items-center gap-3 text-[14px] text-mist">
              Sort by
              <span className="relative">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                  className="h-11 appearance-none rounded-full border border-ink-line bg-ink pl-4 pr-10 text-[16px] text-cloud focus:border-electric focus:outline-none md:h-10 md:text-[14px]">
                  
                  <option value="newest">Newest</option>
                  <option value="highest">Highest rated</option>
                  <option value="lowest">Lowest rated</option>
                </select>
                <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" aria-hidden="true" />
              </span>
            </label>
          </div>

          {visible.length > 0 ?
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((review) =>
            <li key={review.id}>
                  <ReviewCard review={review} />
                </li>
            )}
            </ul> :

          <p className="mt-10 rounded-2xl border border-dashed border-ink-line px-6 py-12 text-center text-mist">
              No reviews with this rating yet.
            </p>
          }
        </Container>
      </section>

      <ReviewFormDialog open={writing} onClose={closeWriting} />
    </>);

}