import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, SearchIcon, XIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Container } from '../components/ui/Container';
import { ArticleCard } from '../components/insights/ArticleCard';
import { FinalCta } from '../components/sections/FinalCta';
import { articles, insightCategories } from '../data/insights';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatDate } from '../utils/date';
import { cn } from '../utils/cn';

export function Insights() {
  usePageMeta(
    'Insights',
    'Articles on AI, digital marketing, SEO, UX/UI design, and business growth from the INK IT Solution team.'
  );
  const [category, setCategory] = useState<(typeof insightCategories)[number]>('All');
  const [query, setQuery] = useState('');

  const featured = articles[0];
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return articles.filter(
      (article) =>
      (category === 'All' || article.category === category) && (
      !term || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(term))
    );
  }, [category, query]);
  const browsing = category !== 'All' || query.trim() !== '';
  const list = browsing ? filtered : filtered.filter((article) => article.slug !== featured.slug);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Ideas on AI, Growth, and Digital Craft."
        description="Practical articles on artificial intelligence, marketing, search, and design — written for business owners and teams."
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Insights', to: '/insights' }]
        } />
      

      {!browsing &&
      <section aria-label="Featured article" className="pb-16">
          <Container>
            <Link
            to={`/insights/${featured.slug}`}
            className="group grid overflow-hidden rounded-[24px] border border-ink-line bg-ink-2 transition-colors duration-200 ease-out hover:border-electric/50 lg:grid-cols-2">
            
              <div className="aspect-[16/10] overflow-hidden lg:aspect-auto">
                <img
                src={featured.image}
                alt=""
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
              
              </div>
              <div className="flex flex-col p-8 md:p-12">
                <p className="flex items-center gap-2.5 text-[13px] text-mist">
                  <span className="rounded-full bg-cyan/10 px-2.5 py-1 font-medium text-cyan">Featured</span>
                  {featured.category} · <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                </p>
                <h2 className="mt-6 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-cloud">
                  {featured.title}
                </h2>
                <p className="mt-4 leading-relaxed text-mist">{featured.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-medium text-cyan">
                  Read article · {featured.readTime}
                  <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Container>
        </section>
      }

      <section className="pb-20 md:pb-28" aria-labelledby="articles-title">
        <Container>
          <h2 id="articles-title" className="sr-only">
            All articles
          </h2>
          <div className="flex flex-col gap-4 border-b border-ink-line pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
              <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
                {insightCategories.map((option) =>
                <li key={option}>
                    <button
                    type="button"
                    aria-pressed={option === category}
                    onClick={() => setCategory(option)}
                    className={cn(
                      'h-10 whitespace-nowrap rounded-full border px-4 text-[14px] transition-colors duration-200 ease-out',
                      option === category ?
                      'border-electric bg-brand-gradient font-medium text-umber' :
                      'border-ink-line text-mist hover:border-mist/50 hover:text-cloud'
                    )}>
                    
                      {option}
                    </button>
                  </li>
                )}
              </ul>
            </div>
            <div className="relative w-full lg:w-72">
              <label htmlFor="insight-search" className="sr-only">
                Search articles
              </label>
              <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" aria-hidden="true" />
              <input
                id="insight-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search articles"
                className="h-11 w-full rounded-full border border-ink-line bg-ink pl-11 pr-10 text-[14.5px] text-cloud placeholder:text-mist/60 focus:border-electric focus:outline-none focus:ring-4 focus:ring-electric/20" />
              
              {query &&
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-mist hover:text-cloud">
                
                  <XIcon className="h-4 w-4" />
                </button>
              }
            </div>
          </div>

          {list.length > 0 ?
          <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {list.map((article) =>
            <li key={article.slug}>
                  <ArticleCard article={article} />
                </li>
            )}
            </ul> :

          <div className="mt-10 rounded-2xl border border-dashed border-ink-line px-6 py-16 text-center">
              <p className="font-display text-xl text-cloud">No articles match “{query || category}”.</p>
              <p className="mt-2 text-mist">Try another keyword or category.</p>
              <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-6 text-[14.5px] font-medium text-cyan underline-offset-4 hover:underline">
              
                Clear filters
              </button>
            </div>
          }
        </Container>
      </section>

      <FinalCta />
    </>);

}