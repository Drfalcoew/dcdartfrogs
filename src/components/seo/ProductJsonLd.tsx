import { useEffect } from 'react';
import { site } from '../../data/site';

export const ProductJsonLd: React.FC = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'product-jsonld';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: site.kit.name,
      description:
        'Printed front hardware that turns a standard 10-gallon glass aquarium, stood vertically, into a front-opening vivarium. The aquarium is not included.',
      image: [
        `${site.url}/images/products/10g-vertical-kit-front.webp`,
        `${site.url}/images/products/10g-vertical-kit-open.webp`,
        `${site.url}/images/products/10g-vertical-kit-main.webp`,
      ],
      brand: {
        '@type': 'Brand',
        name: site.name,
      },
      offers: {
        '@type': 'Offer',
        url: `${site.url}/conversion-kits`,
        priceCurrency: 'USD',
        price: site.kit.price,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
      },
    });
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, []);

  return null;
};
