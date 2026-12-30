import React, { useState } from 'react';
import { speciesArticles } from '../../data/species';
import { createFrog, createVivarium, enterFotw, softDeleteFrog, softDeleteVivarium } from '../../lib/community/api';
import { errorMessage } from '../../lib/community/errors';
import { FrogRoomFrog, FrogRoomVivarium } from '../../lib/community/types';
import { ImagePicker } from './ImagePicker';
import { ReportForm } from './ReportForm';
import { Lightbox } from './Lightbox';
import { EmptyState } from '../ui/EmptyState';
import { useAuth } from '../../context/AuthContext';
import { isModeratorRole } from '../../lib/community/username';

type FrogRoomProps = {
  ownerId: string;
  isOwner: boolean;
  frogs: FrogRoomFrog[];
  vivariums: FrogRoomVivarium[];
  crowned?: boolean;
  onChange: () => void;
};

export const FrogRoom: React.FC<FrogRoomProps> = ({
  ownerId,
  isOwner,
  frogs,
  vivariums,
  crowned,
  onChange,
}) => {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [nickname, setNickname] = useState('');
  const [speciesChoice, setSpeciesChoice] = useState(speciesArticles[0]?.name ?? '');
  const [customSpecies, setCustomSpecies] = useState('');
  const [morph, setMorph] = useState('');
  const [acquired, setAcquired] = useState('');
  const [breeder, setBreeder] = useState('');
  const [frogPhotos, setFrogPhotos] = useState<string[]>([]);
  const [vivName, setVivName] = useState('');
  const [vivSize, setVivSize] = useState('');
  const [vivNotes, setVivNotes] = useState('');
  const [vivPhotos, setVivPhotos] = useState<string[]>([]);
  const [error, setError] = useState('');
  const { profile } = useAuth();
  const canRemove = isOwner || isModeratorRole(profile?.role);

  const otherSpecies = 'Other / free text';
  const speciesOptions = [...speciesArticles.map((item) => item.name), otherSpecies];
  const usingCustomSpecies = speciesChoice === otherSpecies;
  const speciesName = usingCustomSpecies ? customSpecies : speciesChoice;

  return (
    <section className="frog-room" id="frog-room">
      <div className="frog-room-head">
        <div>
          <p className="kicker">My Frog Room</p>
          <h2>
            {frogs.length} {frogs.length === 1 ? 'frog' : 'frogs'}, {vivariums.length}{' '}
            {vivariums.length === 1 ? 'viv' : 'vivs'}
          </h2>
        </div>
        {crowned ? <span className="crown-badge">Frog of the Week</span> : null}
      </div>

      {frogs.length === 0 && vivariums.length === 0 ? (
        <EmptyState title="Frog Room is empty" body="Add a frog or vivarium to show off the collection." />
      ) : null}

      <div className="frog-grid">
        {frogs.map((frog) => (
          <article className="frog-card" key={frog.id}>
            {frog.photo_url ? (
              <button type="button" className="photo-button" onClick={() => setLightbox(frog.photo_url)}>
                <img src={frog.photo_url} alt={frog.nickname} loading="lazy" />
              </button>
            ) : (
              <div className="listing-photo-empty">No photo</div>
            )}
            <h3>{frog.nickname}</h3>
            <p className="species-badge">{frog.species}</p>
            {frog.morph ? <p className="fine">{frog.morph}</p> : null}
            {frog.breeder ? <p className="fine">Breeder: {frog.breeder}</p> : null}
            {isOwner || canRemove ? (
              <div className="frog-card-actions">
                {isOwner && frog.photo_url ? (
                  <button
                    type="button"
                    className="text-action"
                    onClick={() =>
                      void enterFotw({ frogId: frog.id, ownerId, photoUrl: frog.photo_url as string })
                        .then(onChange)
                        .catch((err) => setError(errorMessage(err)))
                    }
                  >
                    Enter Frog of the Week
                  </button>
                ) : null}
                {canRemove ? (
                  <button
                    type="button"
                    className="text-action"
                    onClick={() => {
                      if (!window.confirm('Remove this frog from the Frog Room?')) {
                        return;
                      }
                      void softDeleteFrog(frog.id)
                        .then(onChange)
                        .catch((err) => setError(errorMessage(err)));
                    }}
                  >
                    Remove
                  </button>
                ) : null}
              </div>
            ) : (
              <ReportForm targetType="frog" targetId={frog.id} />
            )}
          </article>
        ))}
        {vivariums.map((viv) => (
          <article className="frog-card" key={viv.id}>
            {viv.photo_url ? (
              <button type="button" className="photo-button" onClick={() => setLightbox(viv.photo_url)}>
                <img src={viv.photo_url} alt={viv.name} loading="lazy" />
              </button>
            ) : (
              <div className="listing-photo-empty">No photo</div>
            )}
            <h3>{viv.name}</h3>
            {viv.size_label ? <p className="species-badge">{viv.size_label}</p> : null}
            {viv.notes ? <p className="fine">{viv.notes}</p> : null}
            {canRemove ? (
              <button
                type="button"
                className="text-action"
                onClick={() => {
                  if (!window.confirm('Remove this vivarium from the Frog Room?')) {
                    return;
                  }
                  void softDeleteVivarium(viv.id)
                    .then(onChange)
                    .catch((err) => setError(errorMessage(err)));
                }}
              >
                Remove
              </button>
            ) : (
              <ReportForm targetType="vivarium" targetId={viv.id} />
            )}
          </article>
        ))}
      </div>

      {isOwner ? (
        <div className="frog-room-forms">
          <form
            className="form"
            onSubmit={(event) => {
              event.preventDefault();
              setError('');
              void createFrog({
                owner_id: ownerId,
                nickname: nickname.trim(),
                species: speciesName.trim(),
                morph: morph.trim() || null,
                photo_url: frogPhotos[0] ?? null,
                acquired_on: acquired || null,
                breeder: breeder.trim() || null,
                notes: null,
              })
                .then(() => {
                  setNickname('');
                  setMorph('');
                  setFrogPhotos([]);
                  onChange();
                })
                .catch((err) => setError(errorMessage(err)));
            }}
          >
            <h3>Add a frog</h3>
            <label>
              Nickname
              <input value={nickname} onChange={(event) => setNickname(event.target.value)} required maxLength={40} />
            </label>
            <label>
              Species
              <select value={speciesChoice} onChange={(event) => setSpeciesChoice(event.target.value)}>
                {speciesOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            {usingCustomSpecies ? (
              <label>
                Species name
                <input
                  value={customSpecies}
                  onChange={(event) => setCustomSpecies(event.target.value)}
                  required
                  autoComplete="off"
                />
              </label>
            ) : null}
            <label>
              Morph
              <input
                value={morph}
                onChange={(event) => setMorph(event.target.value)}
                autoComplete="off"
              />
            </label>
            <label>
              Acquired
              <input type="date" value={acquired} onChange={(event) => setAcquired(event.target.value)} />
            </label>
            <label>
              Breeder
              <input value={breeder} onChange={(event) => setBreeder(event.target.value)} />
            </label>
            <ImagePicker userId={ownerId} bucket="forum" maxFiles={1} urls={frogPhotos} onChange={setFrogPhotos} variant="composer" />
            <button className="btn btn-primary" type="submit">
              Save frog
            </button>
          </form>
          <form
            className="form"
            onSubmit={(event) => {
              event.preventDefault();
              setError('');
              void createVivarium({
                owner_id: ownerId,
                name: vivName.trim(),
                size_label: vivSize.trim() || null,
                photo_url: vivPhotos[0] ?? null,
                notes: vivNotes.trim() || null,
              })
                .then(() => {
                  setVivName('');
                  setVivSize('');
                  setVivNotes('');
                  setVivPhotos([]);
                  onChange();
                })
                .catch((err) => setError(errorMessage(err)));
            }}
          >
            <h3>Add a vivarium</h3>
            <label>
              Name
              <input value={vivName} onChange={(event) => setVivName(event.target.value)} required maxLength={60} />
            </label>
            <label>
              Size
              <input value={vivSize} onChange={(event) => setVivSize(event.target.value)} placeholder="18x18x24" />
            </label>
            <label>
              Plants and notes
              <textarea value={vivNotes} onChange={(event) => setVivNotes(event.target.value)} rows={3} />
            </label>
            <ImagePicker userId={ownerId} bucket="forum" maxFiles={1} urls={vivPhotos} onChange={setVivPhotos} variant="composer" />
            <button className="btn btn-primary" type="submit">
              Save vivarium
            </button>
          </form>
        </div>
      ) : null}
      {error ? <p className="form-error">{error}</p> : null}
      <Lightbox src={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
};
