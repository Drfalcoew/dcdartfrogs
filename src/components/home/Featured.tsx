// src/components/home/FeaturedFrogs.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../ui/Section';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

const productCategories = [
  {
    id: 'conversion-kits',
    title: 'Aquarium Conversion Kits',
    description:
      'Turn standard glass aquariums into clean, front-opening dart frog vivariums with purpose-built printed components.',
    route: '/conversion-kits',
    buttonText: 'Shop Conversion Kits',
    badge: 'BEST SELLER',
  },
  {
    id: 'fruit-fly-tools',
    title: 'Fruit Fly Culture Tools',
    description:
      'Reusable culture inserts and accessories designed to replace messy coffee filters and disposable excelsior.',
    route: '/fruit-fly-tools',
    buttonText: 'Shop Fruit Fly Tools',
    badge: 'BUILT FOR BREEDERS',
  },
  {
    id: 'vivarium-accessories',
    title: 'Vivarium Accessories',
    description:
      'Feeding stations, bromeliad cups, plant holders, clips, mounts, and practical hardware for cleaner builds.',
    route: '/vivarium-accessories',
    buttonText: 'Shop Accessories',
    badge: 'FROG ROOM ESSENTIALS',
  },
];

export const Featured: React.FC = () => {
  return (
    <Section className="featured-products">
      <div className="section-heading">
        <p className="section-eyebrow">SHOP BY CATEGORY</p>

        <h2>Built to Solve Real Frog-Room Problems</h2>

        <p className="section-subtitle">
          No random novelty prints. Every product starts with a problem we encountered
          while building vivariums, culturing flies, or caring for dart frogs.
        </p>
      </div>

      <div className="grid-3 product-category-grid">
        {productCategories.map((category) => (
          <Card key={category.id} title={category.title}>
            <div className="product-category-card">
              <span className="product-badge">
                {category.badge}
              </span>

              <p>{category.description}</p>

              <Link
                to={category.route}
                className="product-category-link"
              >
                <Button variant="secondary">
                  {category.buttonText}
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>

      <div className="featured-products-footer">
        <Link to="/shop">
          <Button>View All Products</Button>
        </Link>
      </div>
    </Section>
  );
};