// src/pages/Business/FruitFlyTools.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';

const designGoals = [
  {
    number: '01',
    title: 'Reusable',
    description:
      'Designed as a washable alternative to disposable coffee filters and excelsior.',
  },
  {
    number: '02',
    title: 'High Climbing Surface',
    description:
      'A dense internal structure gives flies usable vertical surface throughout the culture.',
  },
  {
    number: '03',
    title: 'Easy to Remove',
    description:
      'The insert is intended to lift out as one piece when harvesting flies or cleaning the cup.',
  },
];

const testingItems = [
  'Culture productivity compared with coffee filters and excelsior',
  'Airflow through the center of the culture',
  'Ease of harvesting flies',
  'Cleaning and reusability',
  'Fit inside common 32-ounce culture cups',
  'Resistance to warping in warm, humid conditions',
];

const faqItems = [
  {
    question: 'Is the fruit fly insert available to purchase?',
    answer:
      'Not yet. The current version is still being tested and revised before release.',
  },
  {
    question: 'Does it replace the culture media?',
    answer:
      'No. The insert replaces the climbing material placed above the culture media, not the media itself.',
  },
  {
    question: 'Which culture cups will it fit?',
    answer:
      'The prototype is being designed around common 32-ounce deli-style fruit fly culture cups. Final compatibility will be confirmed before launch.',
  },
  {
    question: 'Can it be reused?',
    answer:
      'That is one of the main design goals. Cleaning durability and repeated-use performance are still being tested.',
  },
];

export const FruitFlyTools: React.FC = () => {
  return (
    <main className="fly-tools-page">
      <Section className="fly-tools-hero">
        <div className="fly-tools-hero-grid">
          <div className="fly-tools-copy">
            <div className="fly-tools-status-row">
              <span className="fly-tools-status">PROTOTYPE</span>
              <span>Currently in frog-room testing</span>
            </div>

            <h1>A Cleaner Way to Build Fruit Fly Cultures.</h1>

            <p className="fly-tools-intro">
              We are developing a reusable culture insert designed to replace
              loose excelsior and folded coffee filters with one removable,
              purpose-built structure.
            </p>

            <div className="fly-tools-actions">
              <Link to="/contact?subject=fruit-fly-insert">
                <Button>Join the Early Interest List</Button>
              </Link>

              <a href="#development">
                <Button variant="secondary">See What We’re Testing</Button>
              </a>
            </div>

            <p className="fly-tools-disclaimer">
              This product is not currently available for purchase.
            </p>
          </div>

          <div className="fly-tools-media">
            <div className="fly-tools-image-wrap">
              <img
                src="/images/products/reusable-excelsior.webp"
                alt="Prototype reusable fruit fly culture insert"
                className="fly-tools-hero-image"
                draggable="false"
              />

              <div className="fly-tools-image-label">
                <span>CURRENT DEVELOPMENT</span>
                <strong>Reusable Fruit Fly Culture Insert</strong>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="fly-tools-problem">
        <div className="fly-tools-section-heading">
          <p className="section-eyebrow">WHY WE’RE BUILDING IT</p>
          <h2>Fruit Fly Cultures Work. The Climbing Material Is the Messy Part.</h2>
          <p>
            Coffee filters collapse, excelsior sheds pieces, and both must be
            replaced with every culture. We wanted a climbing structure that
            could be removed cleanly, washed, and used again.
          </p>
        </div>

        <div className="fly-tools-comparison">
          <article className="fly-tools-comparison-card">
            <span className="fly-tools-comparison-label">TRADITIONAL METHOD</span>
            <h3>Coffee Filters and Excelsior</h3>

            <ul>
              <li>Disposable after each culture</li>
              <li>Can shift or collapse into the media</li>
              <li>Loose material makes cleanup messier</li>
              <li>Inconsistent shape from culture to culture</li>
            </ul>
          </article>

          <article className="fly-tools-comparison-card fly-tools-comparison-card-featured">
            <span className="fly-tools-comparison-label">OUR DESIGN GOAL</span>
            <h3>One Removable Insert</h3>

            <ul>
              <li>Consistent internal climbing structure</li>
              <li>Removes from the cup as one piece</li>
              <li>Designed to be washed and reused</li>
              <li>Built specifically for fruit fly cultures</li>
            </ul>
          </article>
        </div>
      </Section>

      <Section className="fly-tools-goals">
        <div className="fly-tools-section-heading fly-tools-section-heading-center">
          <p className="section-eyebrow">DESIGN PRIORITIES</p>
          <h2>Simple Idea. Serious Testing.</h2>
          <p>
            The final product has to do more than look clever. It needs to make
            culturing flies easier without reducing culture performance.
          </p>
        </div>

        <div className="fly-tools-goal-grid">
          {designGoals.map((goal) => (
            <article className="fly-tools-goal-card" key={goal.number}>
              <span>{goal.number}</span>
              <h3>{goal.title}</h3>
              <p>{goal.description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="fly-tools-development" id="development">
        <div className="fly-tools-development-grid">
          <div className="fly-tools-development-copy">
            <p className="section-eyebrow">CURRENT DEVELOPMENT</p>

            <h2>What We’re Testing Before We Sell It</h2>

            <p>
              We are comparing prototype versions in active cultures and
              changing the geometry based on real results. It will not launch
              until it is genuinely useful.
            </p>

            <ul className="fly-tools-test-list">
              {testingItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="fly-tools-development-image">
            <img
              src="/images/products/reusable-excelsior.webp"
              alt="Fruit fly culture insert being tested inside a culture cup"
              draggable="false"
            />

            <div className="fly-tools-test-badge">
              <strong>Prototype Status</strong>
              <span>Geometry revisions in progress</span>
            </div>
          </div>
        </div>
      </Section>

      <Section className="fly-tools-process">
        <div className="fly-tools-section-heading fly-tools-section-heading-center">
          <p className="section-eyebrow">DEVELOPMENT PROCESS</p>
          <h2>Built Through Real Culture Cycles.</h2>
        </div>

        <div className="fly-tools-process-grid">
          <div>
            <span>1</span>
            <h3>Print</h3>
            <p>Create a new geometry based on the last culture’s results.</p>
          </div>

          <div>
            <span>2</span>
            <h3>Culture</h3>
            <p>Run the design through a complete fruit fly culture cycle.</p>
          </div>

          <div>
            <span>3</span>
            <h3>Compare</h3>
            <p>Compare production, airflow, harvesting, and cleanup.</p>
          </div>

          <div>
            <span>4</span>
            <h3>Revise</h3>
            <p>Keep what works, remove what does not, and test again.</p>
          </div>
        </div>
      </Section>

      <Section className="fly-tools-faq">
        <div className="fly-tools-faq-grid">
          <div>
            <p className="section-eyebrow">QUESTIONS</p>
            <h2>Fruit Fly Insert FAQ</h2>
          </div>

          <div className="fly-tools-faq-list">
            {faqItems.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section className="fly-tools-final-cta">
        <div className="fly-tools-final-cta-inner">
          <div>
            <p className="funnel-eyebrow">HELP SHAPE THE FINAL PRODUCT</p>
            <h2>Culture a Lot of Flies?</h2>
            <p>
              Tell us what you currently use, what frustrates you, and what a
              reusable insert would need to do before you would trust it.
            </p>
          </div>

          <div className="fly-tools-final-actions">
            <Link to="/contact?subject=fruit-fly-insert">
              <Button>Send Prototype Feedback</Button>
            </Link>

            <span>No preorder or payment required.</span>
          </div>
        </div>
      </Section>
    </main>
  );
};