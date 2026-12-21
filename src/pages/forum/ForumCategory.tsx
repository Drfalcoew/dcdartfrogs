import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { MemberChip } from '../../components/community/MemberChip';
import { Pagination } from '../../components/community/Pagination';
import { forumCategories, PAGE_SIZE } from '../../data/community';
import { fetchCategories, fetchThreads } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatWhen } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { ForumCategory as ForumCategoryType, Thread } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const ForumCategory: React.FC = () => {
  const { slug = '' } = useParams();
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get('page') ?? '1') || 1);
  const fallback = forumCategories.find((item) => item.slug === slug);
  const [category, setCategory] = useState<ForumCategoryType | null>(null);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [count, setCount] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    fetchCategories()
      .then((rows) => {
        const match = rows.find((row) => row.slug === slug) ?? null;
        setCategory(match);
        if (!match) {
          return { threads: [], count: 0 };
        }
        return fetchThreads({ categoryId: match.id, page });
      })
      .then((result) => {
        setThreads(result.threads);
        setCount(result.count);
      })
      .catch((err) => setError(errorMessage(err)));
  }, [slug, page]);

  const title = category?.name ?? fallback?.name ?? 'Forum category';
  const description = category?.description ?? fallback?.description ?? 'Dart frog discussion.';

  if (!fallback && isCommunityConfigured && !category && !error) {
    // still loading or missing
  }

  return (
    <>
      <Seo title={`${title} — DC Dart Frogs`} description={description} path={`/forum/c/${slug}`} />
      <Section className="page-intro">
        {!isCommunityConfigured ? (
          <OpeningSoon title={`${title} opening soon`} />
        ) : (
          <>
            <p className="crumbs">
              <Link to="/forum">Forum</Link>
              <span>/</span>
              <span>{title}</span>
            </p>
            <h1>{title}</h1>
            <p className="lede">{description}</p>
            {user ? (
              <Link className="btn btn-primary" to={`/forum/new?category=${slug}`}>
                New thread
              </Link>
            ) : (
              <Link className="btn btn-primary" to="/login">
                Sign in to post
              </Link>
            )}
          </>
        )}
      </Section>
      {isCommunityConfigured ? (
        <Section>
          {error ? <p className="form-error">{error}</p> : null}
          {!category && !error ? <p>Loading…</p> : null}
          {category && threads.length === 0 ? <p>No threads in this board yet.</p> : null}
          <ul className="stack-list">
            {threads.map((thread) => (
              <li key={thread.id}>
                {thread.pinned ? <span className="badge">Pinned</span> : null}{' '}
                <Link to={`/forum/t/${thread.id}`}>{thread.title}</Link>
                <p className="fine">
                  {thread.reply_count} replies · {formatWhen(thread.last_activity_at)}
                </p>
                <MemberChip profile={thread.author} />
              </li>
            ))}
          </ul>
          <Pagination
            page={page}
            count={count}
            pageSize={PAGE_SIZE}
            onPage={(next) => setParams({ page: String(next) })}
          />
        </Section>
      ) : null}
    </>
  );
};
