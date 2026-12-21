import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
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
import { ForumCategory, Thread } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const ForumIndex: React.FC = () => {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const page = Math.max(1, Number(params.get('page') ?? '1') || 1);
  const [categories, setCategories] = useState<ForumCategory[]>([]);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [count, setCount] = useState(0);
  const [error, setError] = useState('');
  const [search, setSearch] = useState(query);

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    fetchCategories()
      .then(setCategories)
      .catch((err) => setError(errorMessage(err)));
  }, []);

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    fetchThreads({ query, page })
      .then((result) => {
        setThreads(result.threads);
        setCount(result.count);
      })
      .catch((err) => setError(errorMessage(err)));
  }, [query, page]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo
          title="Forum — DC Dart Frogs"
          description="Dart frog discussion boards for husbandry, builds, feeders, and meetups."
          path="/forum"
        />
        <OpeningSoon title="Forum opening soon" />
      </Section>
    );
  }

  const boards = categories.length
    ? categories
    : forumCategories.map((category, index) => ({
        id: category.slug,
        slug: category.slug,
        name: category.name,
        description: category.description,
        sort_order: index,
      }));

  return (
    <>
      <Seo
        title="Forum — DC Dart Frogs community"
        description="Talk dart frogs with other keepers: species, vivariums, feeders, health, and meetups."
        path="/forum"
      />
      <Section className="page-intro">
        <p className="kicker">Forum</p>
        <h1>Keeper discussion.</h1>
        <p className="lede">Ask, share builds, and keep the hobby searchable.</p>
        <div className="hero-actions">
          {user ? (
            <Link className="btn btn-primary" to="/forum/new">
              New thread
            </Link>
          ) : (
            <Link className="btn btn-primary" to="/login">
              Sign in to post
            </Link>
          )}
        </div>
        <form
          className="search-row"
          onSubmit={(event) => {
            event.preventDefault();
            setParams(search.trim() ? { q: search.trim() } : {});
          }}
        >
          <label>
            Search threads
            <input value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          <button className="btn btn-secondary" type="submit">
            Search
          </button>
        </form>
      </Section>
      <Section>
        <div className="category-grid">
          {boards.map((category) => (
            <Link className="category-card" key={category.slug} to={`/forum/c/${category.slug}`}>
              <h2>{category.name}</h2>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </Section>
      <Section>
        <h2>{query ? `Results for “${query}”` : 'Latest threads'}</h2>
        {error ? <p className="form-error">{error}</p> : null}
        <ul className="stack-list">
          {threads.map((thread) => (
            <li key={thread.id}>
              {thread.pinned ? <span className="badge">Pinned</span> : null}{' '}
              {thread.locked ? <span className="badge">Locked</span> : null}
              <Link to={`/forum/t/${thread.id}`}>{thread.title}</Link>
              <p className="fine">
                {thread.category?.name} · {thread.reply_count} replies · {formatWhen(thread.last_activity_at)}
              </p>
              <MemberChip profile={thread.author} />
            </li>
          ))}
        </ul>
        <Pagination
          page={page}
          count={count}
          pageSize={PAGE_SIZE}
          onPage={(next) => {
            const nextParams: Record<string, string> = { page: String(next) };
            if (query) {
              nextParams.q = query;
            }
            setParams(nextParams);
          }}
        />
      </Section>
    </>
  );
};
