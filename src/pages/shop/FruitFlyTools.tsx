import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { Button } from '../../components/ui/Button';
import { PhotoSlot } from '../../components/ui/PhotoSlot';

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
    answer: 'No. The current version is still being tested. There is no price and no checkout.',
  },
  {
    question: 'Does it replace the culture media?',
    answer:
      'No. It is meant to replace the climbing material above the media, not the media itself.',
  },
  {
    question: 'Which culture cups will it fit?',
    answer:
      'The prototype is aimed at common 32-ounce deli-style cups. Fit is not confirmed for sale.',
  },
  {
    question: 'Can it be reused?',
    answer:
      'That is the goal. How well it survives washing is part of what is still being tested.',
  },
];

export const FruitFlyTools: React.FC = () => {
  return (
    <>
      <Seo
        title="Fruit fly culture insert — not for sale | DC Dart Frogs"
        description="A reusable fruit fly culture insert is in testing at DC Dart Frogs. It is not for sale. No price, no preorder."
        path="/fruit-fly-tools"
      />
      <Section className="page-intro">
        <div className="split align-start">
          <div>
            <p className="kicker">Prototype — not for sale</p>
            <h1>A reusable insert for fruit fly cultures.</h1>
            <p className="lede">
              Drew is testing a printed climbing piece that lifts out of a culture cup in one go,
              instead of coffee filters or loose excelsior. It is not ready to buy.
            </p>
            <div className="hero-actions">
              <Button to="/contact?subject=fruit-fly-insert">Tell Drew what you use now</Button>
              <Button variant="text" href="#testing">
                What is being tested
              </Button>
            </div>
            <p className="fine">No preorder and no payment.</p>
          </div>
          <PhotoSlot
            label="Prototype photo"
            detail="A bench photo of the insert in a real culture cup is not on the site yet."
          />
        </div>
      </Section>

      <Section>
        <h2>The climbing material is the messy part</h2>
        <div className="split">
          <div>
            <h3>Coffee filters and excelsior</h3>
            <ul className="plain-list">
              <li>Thrown out with the culture</li>
              <li>Can collapse into the media</li>
              <li>Loose fibers make cleanup messier</li>
              <li>Shape changes from cup to cup</li>
            </ul>
          </div>
          <div>
            <h3>What the insert is supposed to do</h3>
            <ul className="plain-list">
              <li>Give flies a consistent place to climb</li>
              <li>Come out of the cup as one piece</li>
              <li>Be washed and used again</li>
              <li>Fit a common 32-ounce culture cup</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="testing">
        <h2>What is being tested</h2>
        <p>It does not go on sale until these are checked in real cultures.</p>
        <ul className="plain-list">
          {testingItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Cultures still need media, flies, and a ventilated cup. The insert does not replace
          those. Notes on running cultures are in the{' '}
          <Link to="/guides/fruit-fly-cultures">fruit fly guide</Link>.
        </p>
      </Section>

      <Section className="band">
        <h2>Questions</h2>
        <div className="faq">
          {faqItems.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
};
