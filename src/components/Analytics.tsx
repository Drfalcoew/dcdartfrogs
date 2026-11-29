import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window { gtag?: (...args: any[]) => void }
}

export default function Analytics() {
  const location = useLocation();

  useEffect(() => {
    window.gtag?.('event', 'page_view', {
      page_path: location.pathname + location.search,
      page_title: document.title,
    });
  }, [location]);

  return null;
}
