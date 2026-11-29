// src/pages/Care/CareGuide.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';

type Guide = {
  id: string;
  category: string;
  title: string;
  description: string;
  readingTime: string;
  route: string;
  featured?: boolean;
};

const guides: Guide[] = [
  {
    id: '10-gallon-conversion',
    category: 'VIVARIUM BUILD',
    title: 'How to Convert a 10-Gallon Aquarium for Dart Frogs',
    description:
      'A practical walkthrough for turning a standard aquarium into a secure, front-opening vertical vivarium.',
    readingTime: '8 min read',
    route: '/guides/10-gallon-aquarium-conversion',
    featured: true,
  },
  {
    id: 'fruit-fly-cultures',
    category: 'FEEDING',
    title: 'How to Start and Maintain Fruit Fly Cultures',
    description:
      'Learn the basic media, climbing material, ventilation, temperature, and timing needed for dependable cultures.',
    readingTime: '7 min read',
    route: '/guides/fruit-fly-cultures',
    featured: true,
  },
  {
    id: 'beginner-vivarium',
    category: 'VIVARIUM BUILD',
    title: 'Dart Frog Vivarium Setup for Beginners',
    description:
      'A complete overview of drainage, substrate, background materials, plants, lighting, ventilation, and humidity.',
    readingTime: '11 min read',
    route: '/guides/dart-frog-vivarium-setup',
    featured: true,
  },
  {
    id: 'plants',
    category: 'PLANTS',
    title: 'Best Plants for Dart Frog Vivariums',
    description:
      'Reliable tropical plants that tolerate humidity, limited root space, regular trimming, and frog-room conditions.',
    readingTime: '6 min read',
    route: '/guides/best-dart-frog-plants',
  },
  {
    id: 'humidity',
    category: 'ENVIRONMENT',
    title: 'Dart Frog Humidity Without a Soaked Vivarium',
    description:
      'Understand the difference between high humidity, useful ventilation, wet surfaces, and dangerous stagnation.',
    readingTime: '5 min read',
    route: '/guides/dart-frog-humidity',
  },
  {
    id: 'lighting',
    category: 'EQUIPMENT',
    title: 'Lighting a Dart Frog Vivarium',
    description:
      'Choose lighting for healthy plant growth without overheating the enclosure or overcomplicating the setup.',
    readingTime: '5 min read',
    route: '/guides/vivarium-lighting',
  },
  {
    id: 'leaf-litter',
    category: 'HUSBANDRY',
    title: 'Why Leaf Litter Matters',
    description:
      'Leaf litter provides cover, feeding surfaces, microfauna habitat, moisture regulation, and a more natural floor.',
    readingTime: '4 min read',
    route: '/guides/dart-frog-leaf-litter',
  },
  {
    id: 'supplements',
    category: 'FEEDING',
    title: 'Fruit Fly Dusting and Supplement Basics',
    description:
      'A straightforward explanation of calcium, vitamin supplements, storage, rotation, and avoiding common mistakes.',
    readingTime: '6 min read',
    route: '/guides/dart-frog-supplements',
  },
  {
    id: 'maintenance',
    category: 'MAINTENANCE',
    title: 'A Simple Dart Frog Vivarium Maintenance Schedule',
    description:
      'Daily, weekly, and monthly tasks that keep a bioactive vivarium stable without constantly tearing it apart.',
    readingTime: '5 min read',
    route: '/guides/vivarium-maintenance',
  },
];

const guideCategories = [
  {
    title: 'Build',
    description:
      'Enclosures, drainage, backgrounds, ventilation, lighting, and complete vivarium construction.',
    anchor: '#all-guides',
  },
  {
    title: 'Feed',
    description:
      'Fruit fly cultures, supplements, feeding schedules, and keeping dependable food available.',
    anchor: '#all-guides',
  },
  {
    title: 'Maintain',
    description:
      'Humidity, sanitation, plant care, troubleshooting, and long-term vivarium stability.',
    anchor: '#all-guides',
  },
];

export const Guides: React.FC = () => {
  const featuredGuides = guides.filter((guide) => guide.featured);

  return (
    <main className="guides-page">
      <Section className="guides-hero">
        <div className="guides-hero-grid">
          <div className="guides-hero-copy">
            <p className="hero-eyebrow">DCDARTFROGS FIELD GUIDES</p>

            <h1>Build Better Vivariums. Keep Healthier Frogs.</h1>

            <p className="guides-hero-description">
              Practical dart frog guides based on real builds, active cultures,
              working vivariums, and lessons learned through trial, testing, and
              daily frog-room use.
            </p>

            <div className="guides-hero-actions">
              <a href="#featured-guides">
                <Button>Explore the Guides</Button>
              </a>

              <Link to="/conversion-kits">
                <Button variant="secondary">
                  View the 10-Gallon Kit
                </Button>
              </Link>
            </div>

            <div className="guides-trust-row">
              <span>No forum archaeology</span>
              <span aria-hidden="true">•</span>
              <span>No unnecessary jargon</span>
              <span aria-hidden="true">•</span>
              <span>Built from real experience</span>
            </div>
          </div>

          <div className="guides-hero-feature">
            <p className="guides-feature-label">START HERE</p>

            <h2>Setting Up Your First Dart Frog Vivarium</h2>

            <p>
              The complete foundation: enclosure choice, drainage, substrate,
              plants, ventilation, lighting, humidity, and the mistakes most
              beginners can avoid.
            </p>

            <Link to="/guides/dart-frog-vivarium-setup">
              Read the Beginner Guide
              <span aria-hidden="true"> →</span>
            </Link>

            <div className="guides-feature-meta">
              <span>Beginner friendly</span>
              <span>11 min read</span>
            </div>
          </div>
        </div>
      </Section>

      <Section className="guides-paths">
        <div className="guides-section-heading">
          <p className="section-eyebrow">CHOOSE YOUR PATH</p>

          <h2>Everything Starts With the Right System.</h2>

          <p>
            Start with the part of dart frog keeping you are working on now.
            Every guide is written to give you a usable answer—not another pile
            of conflicting opinions.
          </p>
        </div>

        <div className="guides-path-grid">
          {guideCategories.map((category, index) => (
            <a
              href={category.anchor}
              className="guides-path-card"
              key={category.title}
            >
              <span>0{index + 1}</span>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <strong>Browse guides →</strong>
            </a>
          ))}
        </div>
      </Section>

      <Section
        className="guides-featured"
        id="featured-guides"
      >
        <div className="guides-section-heading">
          <p className="section-eyebrow">MOST USEFUL FIRST</p>

          <h2>Featured Dart Frog Guides</h2>

          <p>
            These guides cover the questions that matter most when you are
            building your first setup or correcting problems in an existing one.
          </p>
        </div>

        <div className="guides-featured-grid">
          {featuredGuides.map((guide, index) => (
            <article
              className={`guide-feature-card ${
                index === 0 ? 'guide-feature-card-primary' : ''
              }`}
              key={guide.id}
            >
              <div>
                <span className="guide-category">{guide.category}</span>

                <h3>{guide.title}</h3>

                <p>{guide.description}</p>
              </div>

              <div className="guide-card-footer">
                <span>{guide.readingTime}</span>

                <Link to={guide.route}>
                  Read guide
                  <span aria-hidden="true"> →</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        className="guides-library"
        id="all-guides"
      >
        <div className="guides-library-header">
          <div>
            <p className="section-eyebrow">GUIDE LIBRARY</p>
            <h2>Explore Every Topic</h2>
          </div>

          <p>
            Clear answers for building, feeding, planting, maintaining, and
            troubleshooting dart frog systems.
          </p>
        </div>

        <div className="guides-library-grid">
          {guides.map((guide) => (
            <article className="guide-library-card" key={guide.id}>
              <div className="guide-library-top">
                <span className="guide-category">{guide.category}</span>
                <span>{guide.readingTime}</span>
              </div>

              <h3>{guide.title}</h3>

              <p>{guide.description}</p>

              <Link to={guide.route}>
                Read the guide
                <span aria-hidden="true"> →</span>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section className="guides-product-bridge">
        <div className="guides-product-bridge-inner">
          <div className="guides-product-bridge-image">
            <img
              src="/images/products/10g-vertical-kit-main.webp"
              alt="Ten-gallon vertical dart frog aquarium conversion"
              draggable="false"
            />
          </div>

          <div className="guides-product-bridge-copy">
            <p className="funnel-eyebrow">BUILDING A 10-GALLON VIVARIUM?</p>

            <h2>Skip the Improvised Front.</h2>

            <p>
              Our vertical conversion kit turns a standard 10-gallon aquarium
              into a clean, front-opening enclosure using components designed
              specifically for dart frog builds.
            </p>

            <div className="guides-product-benefits">
              <span>Keeper-designed</span>
              <span>Printed in California</span>
              <span>Made to order</span>
            </div>

            <Link to="/conversion-kits">
              <Button>View the 10-Gallon Kit</Button>
            </Link>
          </div>
        </div>
      </Section>

      <Section className="guides-principles">
        <div className="guides-principles-grid">
          <div>
            <p className="section-eyebrow">OUR APPROACH</p>
            <h2>Useful Beats Complicated.</h2>
          </div>

          <div className="guides-principles-list">
            <article>
              <span>01</span>
              <div>
                <h3>Explain the reason</h3>
                <p>
                  Knowing why something works makes it easier to adapt when your
                  exact setup is different.
                </p>
              </div>
            </article>

            <article>
              <span>02</span>
              <div>
                <h3>Show the practical method</h3>
                <p>
                  Every guide should leave you with a clear action—not just a
                  collection of theory.
                </p>
              </div>
            </article>

            <article>
              <span>03</span>
              <div>
                <h3>Correct the common mistakes</h3>
                <p>
                  Most failures come from a few repeated problems: poor airflow,
                  soaked substrate, unstable cultures, and overcomplication.
                </p>
              </div>
            </article>
          </div>
        </div>
      </Section>

      <Section className="guides-final-cta">
        <div className="guides-final-cta-inner">
          <div>
            <p className="funnel-eyebrow">CAN’T FIND THE ANSWER?</p>

            <h2>Tell Us What You’re Building.</h2>

            <p>
              Send us your enclosure size, current setup, or problem. Good
              questions often become the next guide—or the next product.
            </p>
          </div>

          <Link to="/contact">
            <Button>Ask DCDartFrogs</Button>
          </Link>
        </div>
      </Section>
    </main>
  );
};