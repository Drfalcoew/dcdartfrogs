import React from 'react';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { ForumFeed } from '../../components/community/ForumFeed';

export const ForumIndex: React.FC = () => {
  return (
    <>
      <Seo
        title="Forum — DC Dart Frogs community"
        description="Talk dart frogs with other keepers: species, vivariums, feeders, health, and meetups."
        path="/forum"
      />
      <Section className="page-intro">
        <ForumFeed />
      </Section>
    </>
  );
};
