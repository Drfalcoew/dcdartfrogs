export const formatPrice = (cents: number): string => {
  if (cents === 0) {
    return 'Free';
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
};

export const parsePriceToCents = (value: string): number | null => {
  const trimmed = value.trim().replace(/[$,]/g, '');
  if (!trimmed) {
    return null;
  }
  const amount = Number(trimmed);
  if (!Number.isFinite(amount) || amount < 0) {
    return null;
  }
  return Math.round(amount * 100);
};

export const formatWhen = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export const listingCategoryLabel = (category: string): string => {
  switch (category) {
    case 'frogs':
      return 'Frogs';
    case 'plants':
      return 'Plants';
    case 'feeders':
      return 'Feeders & cultures';
    case 'supplies':
      return 'Enclosures & supplies';
    default:
      return category;
  }
};
