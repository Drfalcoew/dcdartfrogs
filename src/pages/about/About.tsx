// src/pages/About/About.tsx

import React from "react";
import { Section } from "../../components/ui/Section";

export const About: React.FC = () => {
  return (
    <>
      <Section className="about-hero">
        <div className="about-grid">

          <div>

            <p className="hero-eyebrow">
              BUILT BY DART FROG KEEPERS
            </p>

            <h1>
              We Design The Gear
              <br />
              We Wanted To Buy.
            </h1>

            <p className="hero-description">
              DCDartFrogs creates premium 3D printed equipment for dart frog
              keepers—from aquarium conversion kits and fruit fly culture tools
              to practical vivarium accessories.
            </p>

            <p className="hero-description">
              Every product begins the same way: we build it, use it in our own
              frog room, improve it through multiple revisions, and only release
              it once it solves a real problem.
            </p>

            <div className="about-stats">

              <div className="card">
                <strong>100+</strong>
                <span>Hours of Design Testing</span>
              </div>

              <div className="card">
                <strong>Real Frog Room</strong>
                <span>Every Product Tested</span>
              </div>

              <div className="card">
                <strong>Made in California</strong>
                <span>Printed to Order</span>
              </div>

            </div>

          </div>

          <div className="about-photo">

            <img
              src="/images/gallery_5.webp"
              alt="Orange Terribilis Dart Frogs"
            />

          </div>

        </div>
      </Section>

      <Section>

        <div className="about-story">

          <h2>
            Built From Experience
          </h2>

          <p>
            Like many hobbyists, we started by converting standard aquariums
            into vivariums and quickly discovered that many of the products on
            the market were either expensive, difficult to use, or simply
            didn't exist.
          </p>

          <p>
            Instead of settling, we began designing our own solutions. Those
            first prototypes evolved into the conversion kits, culture tools,
            and accessories we now manufacture using professional-grade 3D
            printers.
          </p>

          <p>
            Today, every new design is developed with one goal in mind:
            making dart frog keeping simpler, cleaner, and more enjoyable for
            everyone—from first-time hobbyists to experienced breeders.
          </p>

        </div>

      </Section>

      <Section>

        <div className="about-values">

          <div className="about-value-card card">

            <h3>Designed In-House</h3>

            <p>
              Every product starts as an original design and goes through
              multiple prototype revisions before release.
            </p>

          </div>

          <div className="about-value-card card">

            <h3>Tested With Real Animals</h3>

            <p>
              We don't release products until they've been used in functioning
              dart frog vivariums and fruit fly cultures.
            </p>

          </div>

          <div className="about-value-card card">

            <h3>Made For Hobbyists</h3>

            <p>
              We build equipment that we personally use every day, because
              we're hobbyists first and manufacturers second.
            </p>

          </div>

        </div>

      </Section>
    </>
  );
};