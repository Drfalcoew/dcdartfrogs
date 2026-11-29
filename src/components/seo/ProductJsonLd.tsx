import { useEffect } from 'react';
import { Kit, site } from '../../data/site';
import { kitPhotos } from '../../data/photos';

type ProductJsonLdProps = {
  kit: Kit;
};

export const ProductJsonLd: React.FC<ProductJsonLdProps> = ({ kit }) => {
  useEffect(() => {
    const images =
      kit.id === '10'
        ? kitPhotos.map((photo) => `${site.url}${photo.src}`)
        : undefined;

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = `product-jsonld-${kit.id}`;
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: kit.name,
      description: kit.summary,
      ...(images ? { image: images } : {}),
      brand: {
        '@type': 'Brand',
        name: site.name,
      },
      offers: {
        '@type': 'Offer',
        url: `${site.url}/${kit.slug}`,
        priceCurrency: 'USD',
        price: kit.price,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
      },
    });
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [kit]);

  return null;
};
