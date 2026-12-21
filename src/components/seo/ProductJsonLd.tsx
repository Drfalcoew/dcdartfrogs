import { Kit, site } from '../../data/site';
import { kitPath } from '../../data/paths';
import { kitPhotos, twentyGallonPhotos } from '../../data/photos';
import { JsonLd } from './JsonLd';

type ProductJsonLdProps = {
  kit: Kit;
};

export const ProductJsonLd: React.FC<ProductJsonLdProps> = ({ kit }) => {
  const photos = kit.id === '20' ? twentyGallonPhotos : kitPhotos;
  const images = photos.map((photo) => `${site.url}${photo.src}`);

  return (
    <JsonLd
      id={`product-jsonld-${kit.id}`}
      data={{
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: kit.name,
        sku: kit.slug,
        description: kit.summary,
        image: images,
        brand: {
          '@type': 'Brand',
          name: site.name,
        },
        offers: {
          '@type': 'Offer',
          url: `${site.url}${kitPath(kit.slug)}`,
          priceCurrency: 'USD',
          price: kit.price,
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
        },
      }}
    />
  );
};
