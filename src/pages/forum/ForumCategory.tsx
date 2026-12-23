import React from 'react';
import { useParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { ForumFeed } from '../../components/community/ForumFeed';
import { forumCategories } from '../../data/community';

export const ForumCategory: React.FC = () => {
  const { slug = '' } = useParams();
  const fallback = forumCategories.find((item) => item.slug === slug);

  return (
    <>
      <Seo
        title={`${fallback?.name ?? 'Forum'} — Frog Trading Post`}
        description={fallback?.description ?? 'Dart frog discussion.'}
        path={`/forum/c/${slug}`}
      />
      <Section className="page-intro">
        <ForumFeed categorySlug={slug} />
      </Section>
    </>
  );
};
