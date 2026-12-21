import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { forumCategories, PAGE_SIZE } from '../../data/community';
import { fetchCategories, fetchThreads } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatRelative } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { ForumCategory, Thread } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';
import { MemberChip } from './MemberChip';
import { Pagination } from './Pagination';
import { OpeningSoon } from './OpeningSoon';
import { FeedSkeleton } from './Skeleton';

type SortKey = 'latest' | 'top' | 'unanswered';

type ForumFeedProps = {
  categorySlug?: string;
};

export const ForumFeed: React.FC<ForumFeedProps> = ({ categorySlug }) => {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const sort = (params.get('sort') as SortKey) || 'latest';
  const page = Math.max(1, Number(params.get('page') ?? '1') || 1);
  const [categories, setCategories] = useState<ForumCategory[]>([]);
  const [threads, setThreads] = useState<Thread[]>([]);
  const [count, setCount] = useState(0);
  const [error, setError] = useState('');
  const [search, setSearch] = useState(query);
  const [loading, setLoading] = useState(isCommunityConfigured);
  const [categoriesReady, setCategoriesReady] = useState(false);

  const boards = categories.length
    ? categories
    : forumCategories.map((category, index) => ({
        id: category.slug,
        slug: category.slug,
        name: category.name,
        description: category.description,
        sort_order: index,
      }));
  const active = boards.find((board) => board.slug === categorySlug);

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    fetchCategories()
      .then(setCategories)
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setCategoriesReady(true));
  }, []);

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    if (categorySlug && !categoriesReady) {
      return;
    }
    setLoading(true);
    const categoryId = categories.find((item) => item.slug === categorySlug)?.id;
    if (categorySlug && categoriesReady && !categoryId) {
      setThreads([]);
      setCount(0);
      setLoading(false);
      return;
    }
    fetchThreads({ query, page, sort, categoryId })
      .then((result) => {
        setThreads(result.threads);
        setCount(result.count);
      })
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [query, page, sort, categorySlug, categories, categoriesReady]);

  const setFilter = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
    });
    if (!('page' in patch)) {
      next.delete('page');
    }
    setParams(next);
  };

  if (!isCommunityConfigured) {
    return <OpeningSoon title="Forum opening soon" />;
  }

  return (
    <div className="forum-feed">
      <div className="forum-toolbar">
        <div>
          <p className="kicker">Forum</p>
          <h1>{active ? active.name : 'All discussions'}</h1>
          <p className="lede">
            {active ? active.description : 'Every board in one feed. Tap a chip to narrow it.'}
          </p>
        </div>
        {user ? (
          <Link className="btn btn-primary" to={categorySlug ? `/forum/new?category=${categorySlug}` : '/forum/new'}>
            New thread
          </Link>
        ) : (
          <Link className="btn btn-primary" to="/login">
            Sign in to post
          </Link>
        )}
      </div>

      <div className="chip-bar" role="tablist" aria-label="Forum categories">
        <Link className={!categorySlug ? 'chip chip-active' : 'chip'} to="/forum">
          All
        </Link>
        {boards.map((board) => (
          <Link
            key={board.slug}
            className={categorySlug === board.slug ? 'chip chip-active' : 'chip'}
            to={`/forum/c/${board.slug}`}
          >
            {board.name}
          </Link>
        ))}
      </div>

      <div className="sort-tabs" role="tablist" aria-label="Sort threads">
        {(['latest', 'top', 'unanswered'] as SortKey[]).map((key) => (
          <button
            key={key}
            type="button"
            className={sort === key ? 'sort-tab sort-tab-active' : 'sort-tab'}
            onClick={() => setFilter({ sort: key === 'latest' ? '' : key })}
          >
            {key === 'latest' ? 'Latest' : key === 'top' ? 'Top' : 'Unanswered'}
          </button>
        ))}
      </div>

      <form
        className="search-row"
        onSubmit={(event) => {
          event.preventDefault();
          setFilter({ q: search.trim() });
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

      {error ? <p className="form-error">{error}</p> : null}
      {loading ? <FeedSkeleton /> : null}
      {!loading && threads.length === 0 ? <p className="empty-state">No threads match this view yet.</p> : null}
      <ul className="thread-feed">
        {threads.map((thread) => (
          <li className="thread-row" key={thread.id}>
            <div className="thread-row-top">
              {thread.category ? (
                <Link className="chip" to={`/forum/c/${thread.category.slug}`}>
                  {thread.category.name}
                </Link>
              ) : null}
              {thread.pinned ? <span className="badge">Pinned</span> : null}
              {thread.locked ? <span className="badge">Locked</span> : null}
            </div>
            <Link className="thread-title" to={`/forum/t/${thread.id}`}>
              {thread.title}
            </Link>
            <p className="fine">
              {thread.reply_count} replies · {thread.like_count} likes · {formatRelative(thread.last_activity_at)}
            </p>
            <MemberChip profile={thread.author} />
          </li>
        ))}
      </ul>
      <Pagination
        page={page}
        count={count}
        pageSize={PAGE_SIZE}
        onPage={(next) => setFilter({ page: String(next) })}
      />
    </div>
  );
};
