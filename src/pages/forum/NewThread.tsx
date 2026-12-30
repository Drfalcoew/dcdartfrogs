import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { ImagePicker } from '../../components/community/ImagePicker';
import { MentionField } from '../../components/community/MentionField';
import { forumCategories, IMAGE_LIMITS } from '../../data/community';
import { createThread, fetchCategories } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { errorMessage } from '../../lib/community/errors';
import { assertMaxLength, POST_MAX_LENGTH } from '../../lib/community/limits';
import { ForumCategory } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const NewThread: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [categories, setCategories] = useState<ForumCategory[]>([]);
  const [categoryId, setCategoryId] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isCommunityConfigured) {
      return;
    }
    fetchCategories()
      .then((rows) => {
        setCategories(rows);
        const wanted = params.get('category');
        const match = rows.find((row) => row.slug === wanted) ?? rows[0];
        if (match) {
          setCategoryId(match.id);
        }
      })
      .catch((err) => setError(errorMessage(err)));
  }, [params]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo title="New thread — Frog Trading Post" description="Start a forum thread." path="/forum/new" robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!user) {
    return (
      <Section className="page-intro">
        <Seo title="New thread — Frog Trading Post" description="Start a forum thread." path="/forum/new" robots="noindex,follow" />
        <h1>Sign in to start a thread.</h1>
        <Link to="/login">Sign in</Link>
      </Section>
    );
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const nextBody = body.trim();
      assertMaxLength(nextBody, POST_MAX_LENGTH, 'Post');
      const thread = await createThread({
        categoryId,
        authorId: user.id,
        title: title.trim(),
        body: nextBody,
        imageUrls: images,
      });
      navigate(`/forum/t/${thread.id}`);
    } catch (err) {
      setError(errorMessage(err, 'Could not post that thread.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Seo title="New thread — Frog Trading Post" description="Start a forum thread." path="/forum/new" robots="noindex,follow" />
      <Section className="page-intro">
        <p className="kicker">Forum</p>
        <h1>Start a thread.</h1>
        <form className="form" onSubmit={(event) => void submit(event)}>
          <label>
            Category
            <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)} required>
              {(categories.length ? categories : []).map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
              {!categories.length
                ? forumCategories.map((category) => (
                    <option key={category.slug} value="">
                      {category.name}
                    </option>
                  ))
                : null}
            </select>
          </label>
          <label>
            Title
            <input value={title} onChange={(event) => setTitle(event.target.value)} minLength={4} maxLength={140} required />
          </label>
          <label>
            Post
            <MentionField multiline value={body} onChange={setBody} rows={8} maxLength={POST_MAX_LENGTH} required />
          </label>
          <ImagePicker
            userId={user.id}
            bucket="forum"
            maxFiles={IMAGE_LIMITS.maxForumImages}
            urls={images}
            onChange={setImages}
          />
          {error ? <p className="form-error">{error}</p> : null}
          <div className="composer-bar">
            <span className="char-count" aria-live="polite">
              {body.length}/{POST_MAX_LENGTH}
            </span>
            <button className="btn btn-primary" type="submit" disabled={busy || !categoryId}>
              Post thread
            </button>
          </div>
        </form>
      </Section>
    </>
  );
};
