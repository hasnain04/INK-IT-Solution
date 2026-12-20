import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { formatDate } from '../../utils/date';
import type { Article } from '../../types/content';

export function ArticleCard({ article }: {article: Article;}) {
  return (
    <Link
      to={`/insights/${article.slug}`}
      className="group flex h-full flex-col border-t border-ink-line pt-6 transition-colors duration-200 ease-out hover:border-electric">
      
      <p className="flex items-center gap-2.5 text-[13px] text-mist">
        <span className="text-cyan">{article.category}</span>
        <span className="h-1 w-1 rounded-full bg-ink-line" aria-hidden="true" />
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </p>
      <h3 className="mt-4 font-display text-[22px] font-semibold leading-snug tracking-[-0.01em] text-cloud transition-colors duration-200 ease-out group-hover:text-electric">
        {article.title}
      </h3>
      <p className="mt-3 leading-relaxed text-mist">{article.excerpt}</p>
      <span className="mt-auto flex items-center justify-between pt-6 text-[14px]">
        <span className="text-mist">{article.readTime}</span>
        <span className="inline-flex items-center gap-1 font-medium text-cloud transition-colors duration-200 ease-out group-hover:text-cyan">
          Read article
          <ArrowUpRightIcon
            className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true" />
          
        </span>
      </span>
    </Link>);

}