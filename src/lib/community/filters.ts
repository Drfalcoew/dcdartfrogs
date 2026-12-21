import { ListingCategory } from '../../data/community';

export type ListingSort = 'newest' | 'price-asc' | 'price-desc';

export type ListingFilters = {
  category?: ListingCategory | '';
  species?: string;
  state?: string;
  minPrice?: string;
  maxPrice?: string;
  query?: string;
  sort?: ListingSort;
  status?: 'active' | 'pending' | 'sold' | 'all';
};

export const listingSortColumn = (
  sort: ListingSort | undefined,
): { column: 'created_at' | 'price_cents'; ascending: boolean } => {
  if (sort === 'price-asc') {
    return { column: 'price_cents', ascending: true };
  }
  if (sort === 'price-desc') {
    return { column: 'price_cents', ascending: false };
  }
  return { column: 'created_at', ascending: false };
};

export const dollarsToCentsBound = (value: string | undefined): number | null => {
  if (!value || !value.trim()) {
    return null;
  }
  const amount = Number(value);
  if (!Number.isFinite(amount) || amount < 0) {
    return null;
  }
  return Math.round(amount * 100);
};
