import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Button } from '../components/ui/Button';
import { Container } from '../components/ui/Container';
import { ArticleCard } from '../components/insights/ArticleCard';
import { articles } from '../data/insights';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatDate } from '../utils/date';

export function Article() {
  const { slug } = useParams();
  const article = articles.find((entry) => entry.slug === slug);

  usePageMeta(article?.title ?? 'Article', article?.excerpt ?? 'INK IT Solution insights.');

  if (!article) return <Navigate to="/insights" replace />;

  const related = articles.filter((entry) => entry.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumb={[
        { label: 'Home', to: '/' },
        { label: 'Insights', to: '/insights' },
        { label: article.category, to: `/insights/${article.slug}` }]
        }>
        
        <p className="mt-8 text-[14px] text-mist">
          INK IT Solution Team · <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readTime}
        </p>
      </PageHero>

      {article.image &&
      <Container>
          <img src={article.image} alt="" className="aspect-[21/9] w-full rounded-[24px] border border-ink-line object-cover" />
        </Container>
      }

      <article className="py-16 md:py-24">
        <Container>
          <div className="mx-auto max-w-[68ch] space-y-10">
            {article.body.map((block, index) =>
            <section key={block.heading ?? index}>
                {block.heading &&
              <h2 className="mb-4 font-display text-[22px] font-semibold sm:text-[28px] tracking-[-0.02em] text-cloud">{block.heading}</h2>
              }
                <div className="space-y-5 text-[18px] leading-[1.75] text-cloud/85">
                  {block.paragraphs.map((paragraph) =>
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                )}
                </div>
              </section>
            )}

            <aside className="rounded-2xl border border-ink-line bg-ink-2 p-7">
              <p className="font-display text-xl font-semibold text-cloud">Want help putting this into practice?</p>
              <p className="mt-2 text-mist">Talk to our team about your goals — the first consultation is free.</p>
              <Button to="/quote" className="mt-6" trailingIcon={<ArrowUpRightIcon className="h-4 w-4" />}>
                Start a Project
              </Button>
            </aside>
          </div>
        </Container>
      </article>

      <section className="border-t border-ink-line py-20" aria-labelledby="more-title">
        <Container>
          <h2 id="more-title" className="font-display text-3xl font-semibold text-cloud">
            Keep reading
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-3">
            {related.map((entry) =>
            <li key={entry.slug}>
                <ArticleCard article={entry} />
              </li>
            )}
          </ul>
        </Container>
      </section>
    </>);

}