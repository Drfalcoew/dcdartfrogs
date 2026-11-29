import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { site } from '../../data/site';
import { kitPhotos, roomPhotos } from '../../data/photos';

export const About: React.FC = () => {
  const frog = roomPhotos[1];
  const kit = kitPhotos[0];

  return (
    <>
      <Seo
        title="About Drew — DC Dart Frogs"
        description="DC Dart Frogs is Drew’s small shop in California. He prints a 10-gallon aquarium conversion kit for dart frog keepers."
        path="/about"
      />
      <Section className="page-intro">
        <div className="split align-start">
          <div>
            <p className="kicker">{site.location}</p>
            <h1>Drew prints the parts he wanted for his own tanks.</h1>
            <p className="lede">
              DC Dart Frogs is a small shop. The product for sale is a conversion kit for a
              standard 10-gallon aquarium. {site.owner} designs it, prints it in {site.location},
              and uses the same kind of front on tanks he keeps.
            </p>
            <p>
              A fruit fly culture insert is still a prototype. Other accessories are not listed.
              This site does not sell frogs.
            </p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          <figure className="figure">
            <img src={kit.src} alt={kit.alt} width={kit.width} height={kit.height} />
            <figcaption>The kit that is for sale.</figcaption>
          </figure>
        </div>
      </Section>

      <Section>
        <div className="prose">
          <h2>How it started</h2>
          <p>
            Standard aquariums are easy to find and awkward to use as dart frog tanks. The opening
            is on top. Feeding, pruning, and checking the frogs means working over them. Drew
            started printing a front so a 10-gallon tank could stand upright and open like a door.
          </p>
          <p>
            That front is the {site.kit.priceLabel} kit. There is no published count of tanks
            printed, customers, or hours spent on it.
          </p>
          <p>
            <Link to="/conversion-kits">See the kit</Link>
            {' · '}
            <Link to="/gallery">Photos</Link>
          </p>
        </div>
        <figure className="figure figure-narrow">
          <img src={frog.src} alt={frog.alt} width={frog.width} height={frog.height} />
          <figcaption>{frog.caption}</figcaption>
        </figure>
      </Section>
    </>
  );
};
