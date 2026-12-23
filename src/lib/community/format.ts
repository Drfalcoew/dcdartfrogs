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

export const formatJoined = (iso: string): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

export const formatMessageStamp = (iso: string, now = Date.now()): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const sameDay = new Date(now).toDateString() === date.toDateString();
  const time = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  if (sameDay) {
    return time;
  }
  return `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · ${time}`;
};

export const shouldShowMessageTime = (previousIso: string | undefined, currentIso: string, gapMs = 15 * 60 * 1000): boolean => {
  if (!previousIso) {
    return true;
  }
  return new Date(currentIso).getTime() - new Date(previousIso).getTime() >= gapMs;
};

export const formatRelative = (iso: string, now = Date.now()): string => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const delta = Math.round((now - date.getTime()) / 1000);
  if (delta < 45) {
    return 'just now';
  }
  if (delta < 3600) {
    const minutes = Math.max(1, Math.round(delta / 60));
    return `${minutes}m`;
  }
  if (delta < 86400) {
    return `${Math.round(delta / 3600)}h`;
  }
  if (delta < 86400 * 7) {
    return `${Math.round(delta / 86400)}d`;
  }
  return formatWhen(iso);
};

export const fotwWeekStart = (date = new Date()): string => {
  const utc = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() - day + 1);
  return utc.toISOString().slice(0, 10);
};

export const fotwDaysLeft = (date = new Date()): number => {
  const start = new Date(`${fotwWeekStart(date)}T00:00:00Z`);
  start.setUTCDate(start.getUTCDate() + 7);
  return Math.max(1, Math.ceil((start.getTime() - date.getTime()) / 86400000));
};

export const listingCategoryLabel = (category: string): string => {
  switch (category) {
    case 'frogs':
      return 'Frogs';
    case 'reptiles':
      return 'Reptiles';
    case 'amphibians':
      return 'Amphibians';
    case 'inverts':
      return 'Inverts';
    case 'plants':
    case 'feeders':
    case 'supplies':
      return 'Supplies';
    case 'other':
      return 'Other';
    default:
      return category;
  }
};
