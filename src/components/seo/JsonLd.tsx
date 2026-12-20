import { useEffect } from 'react';

type JsonLdProps = {
  id: string;
  data: unknown;
};

export const JsonLd: React.FC<JsonLdProps> = ({ id, data }) => {
  useEffect(() => {
    const existing = document.getElementById(id);
    existing?.remove();

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    script.text = JSON.stringify(data);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [id, data]);

  return null;
};
