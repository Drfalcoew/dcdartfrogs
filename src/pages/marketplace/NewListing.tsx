import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Seo } from '../../components/seo/Seo';
import { Section } from '../../components/ui/Section';
import { OpeningSoon } from '../../components/community/OpeningSoon';
import { ImagePicker } from '../../components/community/ImagePicker';
import { IMAGE_LIMITS, listingCategories, listingSexes, usStates } from '../../data/community';
import { createListing } from '../../lib/community/api';
import { isCommunityConfigured } from '../../lib/community/config';
import { parsePriceToCents } from '../../lib/community/format';
import { errorMessage } from '../../lib/community/errors';
import { Listing } from '../../lib/community/types';
import { useAuth } from '../../context/AuthContext';

export const NewListing: React.FC = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Listing['category']>('frogs');
  const [species, setSpecies] = useState('');
  const [morph, setMorph] = useState('');
  const [sex, setSex] = useState('unknown');
  const [age, setAge] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [price, setPrice] = useState('');
  const [state, setState] = useState(profile?.region && profile.region.length === 2 ? profile.region : 'CA');
  const [city, setCity] = useState('');
  const [shipping, setShipping] = useState(false);
  const [localPickup, setLocalPickup] = useState(true);
  const [photos, setPhotos] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!isCommunityConfigured) {
    return (
      <Section className="page-intro">
        <Seo title="New listing — Frog Trading Post" description="Post a marketplace listing." path="/marketplace/new" robots="noindex,follow" />
        <OpeningSoon />
      </Section>
    );
  }

  if (!user) {
    return (
      <Section className="page-intro">
        <Seo title="New listing — Frog Trading Post" description="Post a marketplace listing." path="/marketplace/new" robots="noindex,follow" />
        <h1>Sign in to post a listing.</h1>
        <Link to="/login">Sign in</Link>
      </Section>
    );
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const cents = parsePriceToCents(price);
    if (cents === null) {
      setError('Enter a price, or 0 for free.');
      return;
    }
    if (!shipping && !localPickup) {
      setError('Choose shipping, local pickup, or both.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const listing = await createListing({
        seller_id: user.id,
        title: title.trim(),
        description: description.trim(),
        category,
        species: species.trim() || null,
        morph: morph.trim() || null,
        sex,
        age: age.trim() || null,
        quantity: Math.max(1, Number(quantity) || 1),
        price_cents: cents,
        photo_urls: photos,
        state,
        city: city.trim() || null,
        shipping,
        local_pickup: localPickup,
      });
      navigate(`/marketplace/${listing.id}`);
    } catch (err) {
      setError(errorMessage(err, 'Could not post that listing.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Seo title="New listing — Frog Trading Post" description="Post a marketplace listing." path="/marketplace/new" robots="noindex,follow" />
      <Section className="page-intro">
        <p className="kicker">Marketplace</p>
        <h1>Post a listing.</h1>
        <p>
          Captive-bred animals only. No illegal, prohibited wild-caught, or CITES-protected species
          without permits. Follow your state and local laws. Frog Trading Post is not a party to the
          sale. Read the <Link to="/marketplace-rules">marketplace rules</Link>.
        </p>
        <form className="form" onSubmit={(event) => void submit(event)}>
          <label>
            Title
            <input value={title} onChange={(event) => setTitle(event.target.value)} minLength={4} maxLength={120} required />
          </label>
          <label>
            Category
            <select value={category} onChange={(event) => setCategory(event.target.value as Listing['category'])}>
              {listingCategories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Species
            <input value={species} onChange={(event) => setSpecies(event.target.value)} />
          </label>
          <label>
            Morph / locale
            <input value={morph} onChange={(event) => setMorph(event.target.value)} />
          </label>
          <label>
            Sex
            <select value={sex} onChange={(event) => setSex(event.target.value)}>
              {listingSexes.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Age
            <input value={age} onChange={(event) => setAge(event.target.value)} placeholder="Juvenile, adult…" />
          </label>
          <label>
            Quantity
            <input type="number" min={1} max={999} value={quantity} onChange={(event) => setQuantity(event.target.value)} />
          </label>
          <label>
            Price (USD)
            <input value={price} onChange={(event) => setPrice(event.target.value)} required />
          </label>
          <label>
            State
            <select value={state} onChange={(event) => setState(event.target.value)}>
              {usStates.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            City
            <input value={city} onChange={(event) => setCity(event.target.value)} />
          </label>
          <label className="check-row">
            <input type="checkbox" checked={shipping} onChange={(event) => setShipping(event.target.checked)} />
            Shipping available
          </label>
          <label className="check-row">
            <input type="checkbox" checked={localPickup} onChange={(event) => setLocalPickup(event.target.checked)} />
            Local pickup
          </label>
          <label>
            Description
            <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={7} required maxLength={8000} />
          </label>
          <ImagePicker
            userId={user.id}
            bucket="listings"
            maxFiles={IMAGE_LIMITS.maxListingPhotos}
            urls={photos}
            onChange={setPhotos}
          />
          {error ? <p className="form-error">{error}</p> : null}
          <button className="btn btn-primary" type="submit" disabled={busy}>
            Publish listing
          </button>
        </form>
      </Section>
    </>
  );
};
