import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { reviews as seedReviews } from '../data/reviews';
import type { Review } from '../types/content';

const STORAGE_KEY = 'inkit-reviews';

export interface NewReview {
  clientName: string;
  position: string;
  company: string;
  category: string;
  rating: number;
  feedback: string;
}

interface ReviewsContextValue {
  /** Newest first: visitor-submitted reviews, then the published list. */
  reviews: Review[];
  average: number;
  /** Count of reviews per star, index 0 = 1 star … index 4 = 5 stars. */
  distribution: number[];
  addReview: (input: NewReview) => Review;
}

const ReviewsContext = createContext<ReviewsContextValue | null>(null);

function loadSubmitted(): Review[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed as Review[] : [];
  } catch {
    return [];
  }
}

export function ReviewsProvider({ children }: {children: React.ReactNode;}) {
  const [submitted, setSubmitted] = useState<Review[]>(loadSubmitted);

  const addReview = useCallback((input: NewReview) => {
    const review: Review = {
      id: `visitor-${Date.now()}`,
      clientName: input.clientName.trim(),
      position: input.position.trim() || undefined,
      company: input.company.trim(),
      category: input.category,
      rating: input.rating,
      feedback: input.feedback.trim(),
      date: new Date().toISOString().slice(0, 10),
      placeholder: false,
      submitted: true
    };
    setSubmitted((current) => {
      const next = [review, ...current];
      try {
        // Stored in this browser until a reviews backend / moderation tool is connected.
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {

        // Storage unavailable — the review still shows for this visit.
      }return next;
    });
    return review;
  }, []);

  const value = useMemo<ReviewsContextValue>(() => {
    const all = [...submitted, ...seedReviews];
    const rated = all.filter((review) => review.rating);
    const distribution = [0, 0, 0, 0, 0];
    rated.forEach((review) => {
      distribution[(review.rating ?? 1) - 1] += 1;
    });
    const average = rated.length ? rated.reduce((sum, review) => sum + (review.rating ?? 0), 0) / rated.length : 0;
    return { reviews: all, average, distribution, addReview };
  }, [submitted, addReview]);

  return <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>;
}

export function useReviews() {
  const context = useContext(ReviewsContext);
  if (!context) throw new Error('useReviews must be used inside ReviewsProvider');
  return context;
}