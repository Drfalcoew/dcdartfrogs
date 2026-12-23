import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { getKit, KitId, kits, site } from '../../data/site';
import { trackLead } from '../../lib/analytics';

const topics = [
  { id: '10', label: 'Order the 10-gallon kit — $29' },
  { id: '20', label: `Order the 20-gallon kit — ${kits[1].priceLabel}` },
  { id: 'fit', label: 'Will it fit my tank?' },
  { id: 'other', label: 'Something else' },
];

export const Contact: React.FC = () => {
  const [params] = useSearchParams();
  const requested = params.get('kit') ?? '';
  const initial = topics.some((topic) => topic.id === requested) ? requested : '10';
  const [notice, setNotice] = useState('');

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const replyTo = String(data.get('replyTo') ?? '').trim();
    const topicId = String(data.get('topic') ?? 'other');
    const topic = topics.find((item) => item.id === topicId)?.label ?? 'Order';
    const message = String(data.get('message') ?? '').trim();
    const kitNote =
      topicId === '10' || topicId === '20'
        ? `\nKit: ${getKit(topicId as KitId).name} (${getKit(topicId as KitId).priceLabel})`
        : '';
    trackLead(topicId);
    const subject = encodeURIComponent(`Frog Trading Post — ${topic}`);
    const body = encodeURIComponent(`Name: ${name}\nReply to: ${replyTo}${kitNote}\n\n${message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setNotice('If your email app did not open, try again from a device that has one.');
  };

  return (
    <>
      <Seo
        title="Order a kit — Frog Trading Post"
        description={`Order a 10-gallon prototype kit for ${kits[0].priceLabel} or a 20-gallon prototype kit for ${kits[1].priceLabel}.`}
        path="/contact"
      />
      <Section className="page-intro">
        <div className="split align-start">
          <div>
            <p className="kicker">Order</p>
            <h1>Order a kit.</h1>
            <p className="lede">
              10-gallon is {kits[0].priceLabel}. 20-gallon is {kits[1].priceLabel}. Petco Imagitarium
              tanks only. Printed in {site.location}. The tank is not included.
            </p>
            <p className="fine">This opens your email app with the order filled in. This site does not keep a copy.</p>
          </div>

          <form className="form" key={initial} onSubmit={onSubmit}>
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Your email
              <input name="replyTo" type="email" autoComplete="email" required />
            </label>
            <label>
              What do you want
              <select name="topic" defaultValue={initial}>
                {topics.map((topic) => (
                  <option key={topic.id} value={topic.id}>
                    {topic.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Message
              <textarea name="message" rows={6} required placeholder="Tank brand, and anything else." />
            </label>
            <button className="btn btn-primary" type="submit">
              Send order
            </button>
            {notice ? <p className="fine">{notice}</p> : null}
          </form>
        </div>
      </Section>
    </>
  );
};
