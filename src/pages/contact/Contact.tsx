import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { site } from '../../data/site';

const topics = [
  { id: 'kit-fit', label: 'Will the kit fit my tank?' },
  { id: 'order', label: 'An order' },
  { id: 'fruit-fly-insert', label: 'Fruit fly insert' },
  { id: 'horizontal-kit', label: 'Horizontal kit' },
  { id: 'accessory', label: 'A printed part that is not listed' },
  { id: 'other', label: 'Something else' },
];

export const Contact: React.FC = () => {
  const [params] = useSearchParams();
  const requested = params.get('subject') ?? '';
  const initial = topics.some((topic) => topic.id === requested) ? requested : 'other';
  const [notice, setNotice] = useState('');

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const topicId = String(data.get('topic') ?? 'other');
    const topic = topics.find((item) => item.id === topicId)?.label ?? 'Question';
    const message = String(data.get('message') ?? '').trim();
    const subject = encodeURIComponent(`DC Dart Frogs — ${topic}`);
    const body = encodeURIComponent(`Name: ${name}\nReply to: ${email}\nTopic: ${topic}\n\n${message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setNotice('If your email app did not open, copy the address above and send it yourself. This page does not store the message.');
  };

  return (
    <>
      <Seo
        title="Contact Drew — DC Dart Frogs"
        description={`Email ${site.email} about kit fit, an order, or a part that is not listed. DC Dart Frogs is in California.`}
        path="/contact"
      />
      <Section className="page-intro">
        <div className="split align-start">
          <div>
            <p className="kicker">Contact</p>
            <h1>Email Drew.</h1>
            <p className="lede">
              Fit questions, orders, and parts that are not on the site. He prints in{' '}
              {site.location}. No phone number is published.
            </p>
            <p className="email-block">
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p className="fine">
              There is no published reply-time promise. The form opens your email app. It does not
              send mail by itself, and this website does not keep a copy.
            </p>
          </div>

          <form className="form" onSubmit={onSubmit}>
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Your email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Topic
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
              <textarea name="message" rows={6} required />
            </label>
            <button className="btn btn-primary" type="submit">
              Open email
            </button>
            {notice ? <p className="fine">{notice}</p> : null}
          </form>
        </div>
      </Section>
    </>
  );
};
