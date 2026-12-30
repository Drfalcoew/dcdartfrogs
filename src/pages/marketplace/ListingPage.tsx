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
import { StarRating } from '../../components/community/StarRating';
import { formatRelative, listingCategoryLabel } from '../../lib/community/format';
import {
  fetchFeedbackForListing,
  fetchListing,
  fetchListingBuyerCandidates,
  leaveFeedback,
  startConversation,
  updateListing,
} from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { formatPrice } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { FEEDBACK_COMMENT_MAX, FeedbackStars, starsFromRating } from '../../lib/community/feedback';
import { isModeratorRole } from '../../lib/community/username';
import { Feedback, Listing, Profile } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const ListingPage: React.FC = () => {
  const { listingId = '' } = useParams();
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [listing, setListing] = useState<Listing | null>(null);
  const [error, setError] = useState('');
  const [feedbackStars, setFeedbackStars] = useState<FeedbackStars>(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [notice, setNotice] = useState('');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [saleOpen, setSaleOpen] = useState(false);
  const [candidates, setCandidates] = useState<Profile[]>([]);
  const [buyerChoice, setBuyerChoice] = useState('');
  const [saleBusy, setSaleBusy] = useState(false);
  const [existingFeedback, setExistingFeedback] = useState<Feedback[]>([]);

  const reload = () =>
    fetchListing(listingId)
      .then(async (next) => {
        setListing(next);
        if (next?.status === 'sold') {
          setExistingFeedback(await fetchFeedbackForListing(next.id).catch(() => [] as Feedback[]));
        } else {
          setExistingFeedback([]);
        }
      })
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
  const recordedBuyer = Boolean(listing.buyer_id);
  const isBuyer = Boolean(user && listing.buyer_id && user.id === listing.buyer_id);
  const alreadyRated = Boolean(user && existingFeedback.some((item) => item.from_id === user.id));
  const canRateSeller = Boolean(user && listing.status === 'sold' && isBuyer && !alreadyRated);
  const canRateBuyer = Boolean(user && listing.status === 'sold' && owner && recordedBuyer && !alreadyRated);

  const openSalePicker = () => {
    setError('');
    setBuyerChoice(listing.buyer_id ?? '');
    setSaleOpen(true);
    void fetchListingBuyerCandidates(listing.id)
      .then(setCandidates)
      .catch((err) => setError(errorMessage(err, 'Could not load people who messaged about this listing.')));
  };

  const markSold = () => {
    setSaleBusy(true);
    const buyerId = buyerChoice || null;
    void updateListing(listing.id, { status: 'sold', buyer_id: buyerId })
      .then(() => {
        setSaleOpen(false);
        setNotice(buyerId ? 'Listing marked sold.' : 'Listing marked sold. Feedback stays closed until a buyer is recorded.');
        return reload();
      })
      .catch((err) => setError(errorMessage(err, 'Could not mark that listing sold.')))
      .finally(() => setSaleBusy(false));
  };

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
                    onClick={() => {
                      if (status === 'sold') {
                        openSalePicker();
                        return;
                      }
                      void updateListing(listing.id, { status }).then(() => reload());
                    }}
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
        {listing.status === 'sold' && listing.buyer ? (
          <p className="fine">
            Buyer:{' '}
            <Link to={`/u/${listing.buyer.username}`}>{listing.buyer.display_name}</Link>
          </p>
        ) : null}
        {owner && listing.status === 'sold' && !listing.buyer_id ? (
          <p>
            <button type="button" className="btn btn-secondary" onClick={openSalePicker}>
              Record the buyer
            </button>
          </p>
        ) : null}
        {existingFeedback.length ? (
          <ul className="stack-list sale-feedback-list">
            {existingFeedback.map((item) => (
              <li key={item.id}>
                <StarRating value={starsFromRating(item.rating, item.stars)} />
                {item.from_profile ? (
                  <>
                    {' '}
                    from <Link to={`/u/${item.from_profile.username}`}>{item.from_profile.display_name}</Link>
                  </>
                ) : null}
                {item.comment ? <p>{item.comment}</p> : null}
              </li>
            ))}
          </ul>
        ) : null}
        {user && (canRateSeller || canRateBuyer) ? (
          <form
            className="form"
            onSubmit={(event) => {
              event.preventDefault();
              const toId = canRateSeller ? listing.seller_id : listing.buyer_id;
              if (!toId) {
                return;
              }
              void leaveFeedback({
                fromId: user.id,
                toId,
                listingId: listing.id,
                stars: feedbackStars,
                comment: feedbackComment,
              })
                .then(() => {
                  setNotice(canRateSeller ? 'Feedback saved on the seller profile.' : 'Feedback saved on the buyer profile.');
                  setFeedbackComment('');
                  return reload();
                })
                .catch((err) => setError(errorMessage(err, 'Could not save feedback.')));
            }}
          >
            <h2>{canRateSeller ? 'Rate the seller' : 'Rate the buyer'}</h2>
            <StarRating value={feedbackStars} onChange={setFeedbackStars} label={canRateSeller ? 'Seller rating' : 'Buyer rating'} />
            <label>
              Comment (optional)
              <textarea
                value={feedbackComment}
                onChange={(event) => setFeedbackComment(event.target.value)}
                rows={3}
                maxLength={FEEDBACK_COMMENT_MAX}
              />
            </label>
            <button className="btn btn-primary" type="submit">
              Submit feedback
            </button>
          </form>
        ) : null}
        {saleOpen ? (
          <div className="sale-picker" role="dialog" aria-modal="true" aria-labelledby="sale-picker-title">
            <div className="sale-picker-card">
              <h2 id="sale-picker-title">Who bought this?</h2>
              <p className="fine">Pick the member who messaged you, or someone else if they are not on the site.</p>
              <label>
                Buyer
                <select value={buyerChoice} onChange={(event) => setBuyerChoice(event.target.value)}>
                  <option value="">Someone else / not on site</option>
                  {candidates.map((person) => (
                    <option key={person.id} value={person.id}>
                      {person.display_name} (@{person.username})
                    </option>
                  ))}
                </select>
              </label>
              <div className="hero-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setSaleOpen(false)} disabled={saleBusy}>
                  Cancel
                </button>
                <button type="button" className="btn btn-primary" onClick={markSold} disabled={saleBusy}>
                  {saleBusy ? 'Saving…' : 'Mark sold'}
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </Section>
    </>
  );
};
