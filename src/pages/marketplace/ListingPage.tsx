import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { MemberChip } from '../../components/community/MemberChip';
import { MentionText } from '../../components/community/MentionText';
import { PhotoGrid } from '../../components/community/PhotoGrid';
import { Lightbox } from '../../components/community/Lightbox';
import { ReportForm } from '../../components/community/ReportForm';
import { CardMenu } from '../../components/community/CardMenu';
import { FeedActions } from '../../components/community/FeedActions';
import { formatRelative, listingCategoryLabel } from '../../lib/community/format';
import { fetchListing, leaveFeedback, startConversation, updateListing } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatPrice } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { isModeratorRole } from '../../lib/community/username';
import { Listing } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const ListingPage: React.FC = () => {
  const { listingId = '' } = useParams();
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [listing, setListing] = useState<Listing | null>(null);
  const [error, setError] = useState('');
  const [feedbackRating, setFeedbackRating] = useState<'positive' | 'neutral' | 'negative'>('positive');
  const [feedbackComment, setFeedbackComment] = useState('');
  const [notice, setNotice] = useState('');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const reload = () =>
    fetchListing(listingId)
      .then(setListing)
      .catch((err) => setError(errorMessage(err)));

  useEffect(() => {
    if (!isCommunityConfigured || !listingId) {
      return;
    }
    void reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listingId]);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo title="Listing — Frog Trading Post" description="Marketplace listing." path={`/marketplace/${listingId}`} robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!listing && !error) {
    return (
      <Section className="page-intro">
        <Seo title="Listing — Frog Trading Post" description="Marketplace listing." path={`/marketplace/${listingId}`} />
        <h1>Loading listing…</h1>
      </Section>
    );
  }

  if (!listing) {
    return (
      <Section className="page-intro">
        <Seo title="Listing not found — Frog Trading Post" description="That listing is not available." path={`/marketplace/${listingId}`} robots="noindex,follow" />
        <h1>That listing is not here.</h1>
        <Link to="/?c=for-sale">Back to for sale</Link>
      </Section>
    );
  }

  const owner = user?.id === listing.seller_id;
  const mod = isModeratorRole(profile?.role);

  const messageSeller = async () => {
    if (!user || !listing.seller_id) {
      navigate('/login');
      return;
    }
    try {
      const conversationId = await startConversation(listing.seller_id, listing.id);
      navigate(`/messages/${conversationId}`);
    } catch (err) {
      setError(errorMessage(err, 'Could not start that conversation.'));
    }
  };

  return (
    <>
      <Seo
        title={`${listing.title} — Frog Trading Post marketplace`}
        description={listing.description.slice(0, 150)}
        path={`/marketplace/${listing.id}`}
        image={listing.photo_urls[0]}
      />
      <Section className="wall-page">
        <article className="wall-card post-view">
        <div className="wall-card-head">
          <MemberChip
            profile={listing.seller}
            meta={[
              formatRelative(listing.created_at),
              'For sale',
              listingCategoryLabel(listing.category),
              [listing.city, listing.state].filter(Boolean).join(', '),
            ]
              .filter(Boolean)
              .join(' · ')}
          />
          <CardMenu>
            {owner || mod
              ? (['active', 'pending', 'sold'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    className="card-menu-item"
                    onClick={() => void updateListing(listing.id, { status }).then(() => reload())}
                  >
                    Mark {status}
                  </button>
                ))
              : null}
            {owner || mod ? (
              <button
                type="button"
                className="card-menu-item"
                onClick={() =>
                  void updateListing(listing.id, { deleted_at: new Date().toISOString() }).then(() =>
                    navigate('/?c=for-sale'),
                  )
                }
              >
                Delete
              </button>
            ) : null}
            <ReportForm targetType="listing" targetId={listing.id} trigger="menu" />
          </CardMenu>
        </div>
        <h1 className="post-view-title">{listing.title}</h1>
        <div className="listing-meta">
          <p className="price-sm">{formatPrice(listing.price_cents)}</p>
          <p className="fine">
            {listing.city ? `${listing.city}, ` : ''}
            {listing.state}
          </p>
        </div>
        <PhotoGrid photos={listing.photo_urls} onOpen={setLightbox} />
        <Lightbox
          photos={lightbox === null ? [] : listing.photo_urls}
          index={lightbox ?? 0}
          onIndex={setLightbox}
          onClose={() => setLightbox(null)}
        />
        <div className="post-body">
          <MentionText text={listing.description} />
        </div>
        <dl className="spec">
          {listing.species ? (
            <div>
              <dt>Species</dt>
              <dd>{listing.species}</dd>
            </div>
          ) : null}
          {listing.morph ? (
            <div>
              <dt>Morph / locale</dt>
              <dd>{listing.morph}</dd>
            </div>
          ) : null}
          {listing.sex ? (
            <div>
              <dt>Sex</dt>
              <dd>{listing.sex}</dd>
            </div>
          ) : null}
          {listing.age ? (
            <div>
              <dt>Age</dt>
              <dd>{listing.age}</dd>
            </div>
          ) : null}
          <div>
            <dt>Quantity</dt>
            <dd>{listing.quantity}</dd>
          </div>
          <div>
            <dt>Fulfillment</dt>
            <dd>
              {[listing.shipping ? 'Shipping' : null, listing.local_pickup ? 'Local pickup' : null]
                .filter(Boolean)
                .join(' · ')}
            </dd>
          </div>
        </dl>
        <p className="notice">
          Frog Trading Post is not a party to this sale and does not guarantee animals, payments, or
          shipping. Buyer and seller deal directly. Use a protected payment method, check seller
          history, and follow local laws and carrier rules for live animals.
        </p>
        {error ? <p className="form-error">{error}</p> : null}
        {notice ? <p className="fine">{notice}</p> : null}
        <div className="hero-actions">
          {!owner ? (
            <button type="button" className="btn btn-primary" onClick={() => void messageSeller()}>
              Message seller
            </button>
          ) : null}
          {listing.seller ? (
            <Link className="btn btn-secondary" to={`/u/${listing.seller.username}`}>
              Seller profile
            </Link>
          ) : null}
        </div>
        <FeedActions
          kind="listing"
          targetId={listing.id}
          userId={user?.id}
          likeCount={listing.like_count ?? 0}
          commentCount={listing.comment_count ?? 0}
          liked={false}
          viewAllHref={`/marketplace/${listing.id}`}
          defaultOpen
          onChanged={() => void reload()}
        />
        </article>
        {user && listing.status === 'sold' && listing.seller && user.id !== listing.seller_id ? (
          <form
            className="form"
            onSubmit={(event) => {
              event.preventDefault();
              void leaveFeedback({
                fromId: user.id,
                toId: listing.seller_id,
                listingId: listing.id,
                rating: feedbackRating,
                comment: feedbackComment,
              })
                .then(() => setNotice('Feedback saved on the seller profile.'))
                .catch((err) => setError(errorMessage(err, 'Could not save feedback.')));
            }}
          >
            <h2>Leave feedback</h2>
            <label>
              Rating
              <select
                value={feedbackRating}
                onChange={(event) => setFeedbackRating(event.target.value as typeof feedbackRating)}
              >
                <option value="positive">Positive</option>
                <option value="neutral">Neutral</option>
                <option value="negative">Negative</option>
              </select>
            </label>
            <label>
              Comment
              <textarea value={feedbackComment} onChange={(event) => setFeedbackComment(event.target.value)} rows={3} />
            </label>
            <button className="btn btn-primary" type="submit">
              Submit feedback
            </button>
          </form>
        ) : null}
      </Section>
    </>
  );
};
