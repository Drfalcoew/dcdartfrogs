import React, { useState } from 'react';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';

export const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    // connect backend later
    setStatus('submitted');
  };

  return (
    <>
      <Section className="contact-hero">
        <div className="contact-grid">

          <div className="contact-copy">

            <span className="hero-eyebrow">
              QUESTIONS • CUSTOM BUILDS • PRODUCT IDEAS
            </span>

            <h1>
              Let's Build
              <br />
              Something Better.
            </h1>

            <p className="hero-description">
              Whether you have questions about a conversion kit,
              need help with a vivarium build,
              have an idea for a new 3D printed product,
              or just want to talk dart frogs—
              I'd love to hear from you.
            </p>

            <div className="contact-highlights">

              <div>
                <strong>Custom Prints</strong>
                <span>Need something unique?</span>
              </div>

              <div>
                <strong>Build Questions</strong>
                <span>Happy to help.</span>
              </div>

              <div>
                <strong>Usually replies within 24 hours</strong>
                <span>No support ticket nonsense.</span>
              </div>

            </div>

          </div>

          <div className="card">

            {status === 'submitted' ? (

              <div className="contact-success">

                <h2>Message Sent.</h2>

                <p>
                  Thanks for reaching out! I'll get back to you as soon as I can.
                </p>

              </div>

            ) : (

              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >

                <label>
                  Name
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label>
                  Message
                  <textarea
                    rows={6}
                    placeholder="Tell me what you're building..."
                    required
                  />
                </label>

                <Button type="submit">
                  Send Message
                </Button>

              </form>

            )}

          </div>

        </div>
      </Section>
    </>
  );
};