import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { kitCompatibility, kitIncludes, site } from '../../data/site';
import { kitPhotos, roomPhotos } from '../../data/photos';

const homePhotos = [
  roomPhotos[0],
  roomPhotos[1],
  roomPhotos[3],
  roomPhotos[2],
];

export const Home: React.FC = () => {
  return (
    <>
      <Seo title="DC Dart Frogs — 10-gallon aquarium conversion kits" description={site.description} path="/" />

      <Section className="hero">
        <div className="hero-grid">
          <div>
            <p className="kicker">For dart frog keepers</p>
            <h1>A front door for a 10-gallon aquarium.</h1>
            <p className="lede">
              Printed hardware so you can stand a standard 10-gallon tank on end and open it from
              the front. {site.owner} designs it and prints it in {site.location}. The glass tank
              is not included.
            </p>
            <div className="hero-actions">
              <Button to="/conversion-kits#order">Buy the kit — {site.kit.priceLabel}</Button>
              <Button variant="text" to="/contact?subject=kit-fit">
                Questions about fit
              </Button>
            </div>
            <p className="contact-line">
              Email{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>

          <figure className="figure">
            <img
              src={kitPhotos[0].src}
              alt={kitPhotos[0].alt}
              width={kitPhotos[0].width}
              height={kitPhotos[0].height}
            />
            <figcaption>{kitPhotos[0].caption}</figcaption>
          </figure>
        </div>

        <dl className="facts">
          <div>
            <dt>Price</dt>
            <dd>{site.kit.priceLabel}</dd>
          </div>
          <div>
            <dt>Made</dt>
            <dd>Printed to order in {site.location}</dd>
          </div>
          <div>
            <dt>Tank</dt>
            <dd>Not included</dd>
          </div>
          <div>
            <dt>Shipping</dt>
            <dd>Calculated at Stripe checkout</dd>
          </div>
        </dl>
      </Section>

      <Section>
        <div className="split">
          <div>
            <h2>What you get</h2>
            <p>
              The kit is the printed front. You supply the aquarium and the rest of the vivarium.
            </p>
            <ul className="plain-list">
              {kitIncludes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Check this before you pay</h2>
            <ul className="plain-list">
              {kitCompatibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              <Link to="/guides/10-gallon-aquarium-conversion">
                How the conversion goes together
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <Section className="band">
        <h2>Not for sale yet</h2>
        <div className="stack">
          <article className="row-card">
            <p className="status">Prototype</p>
            <div>
              <h3>Fruit fly culture insert</h3>
              <p>
                A reusable climbing piece meant to replace coffee filters and excelsior. It is
                still being tested. There is no price and no checkout.
              </p>
            </div>
            <Button variant="secondary" to="/fruit-fly-tools">
              Read the status
            </Button>
          </article>
          <article className="row-card">
            <p className="status">No listing</p>
            <div>
              <h3>Vivarium accessories</h3>
              <p>
                Cups, clips, and holders are not listed. There are no photos or prices for them.
              </p>
            </div>
            <Button variant="secondary" to="/vivarium-accessories">
              See the note
            </Button>
          </article>
        </div>
      </Section>

      <Section>
        <div className="section-head">
          <h2>Frogs and tanks</h2>
          <p>
            Photos from the files on this site. Captions only say what the picture shows.
          </p>
        </div>
        <div className="photo-grid">
          {homePhotos.map((photo) => (
            <figure key={photo.src} className="figure">
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p>
          <Link to="/gallery">All photos</Link>
        </p>
      </Section>

      <Section className="band">
        <div className="section-head">
          <h2>Care notes</h2>
          <p>Written guides already on the site. They are husbandry notes, not a product guarantee.</p>
        </div>
        <ul className="link-list">
          <li>
            <Link to="/guides/dart-frog-vivarium-setup">Dart frog vivarium setup for beginners</Link>
          </li>
          <li>
            <Link to="/guides/10-gallon-aquarium-conversion">
              How to convert a 10-gallon aquarium
            </Link>
          </li>
          <li>
            <Link to="/guides/fruit-fly-cultures">How to start and maintain fruit fly cultures</Link>
          </li>
          <li>
            <Link to="/guides">All guides</Link>
          </li>
        </ul>
      </Section>
    </>
  );
};
