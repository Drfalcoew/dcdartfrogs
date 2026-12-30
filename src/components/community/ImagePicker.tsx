import React, { useId, useRef, useState } from 'react';
import { IMAGE_LIMITS } from '../../data/community';
import { compressImage } from '../../lib/community/images';
import { errorMessage } from '../../lib/community/errors';
import { uploadCommunityImage } from '../../lib/community/api';

type ImagePickerProps = {
  userId: string;
  bucket: 'forum' | 'listings' | 'avatars';
  maxFiles: number;
  urls: string[];
  onChange: (urls: string[]) => void;
  variant?: 'default' | 'composer';
};

const PhotoIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path
      fill="currentColor"
      d="M4 5h3.2l1.3-2h7l1.3 2H20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm8 3.2A4.3 4.3 0 1 0 16.3 12 4.3 4.3 0 0 0 12 8.2zm0 2A2.3 2.3 0 1 1 9.7 12 2.3 2.3 0 0 1 12 10.2z"
    />
  </svg>
);

export const ImagePicker: React.FC<ImagePickerProps> = ({
  userId,
  bucket,
  maxFiles,
  urls,
  onChange,
  variant = 'default',
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputId = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const limits =
    bucket === 'avatars' ? IMAGE_LIMITS.avatar : bucket === 'forum' ? IMAGE_LIMITS.forum : IMAGE_LIMITS.listing;

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) {
      return;
    }
    setBusy(true);
    setError('');
    try {
      const next = bucket === 'avatars' ? [] : [...urls];
      for (const file of Array.from(files)) {
        if (next.length >= maxFiles) {
          break;
        }
        const blob = await compressImage(file, limits);
        const url = await uploadCommunityImage(bucket, userId, blob);
        next.push(url);
      }
      onChange(next);
    } catch (err) {
      setError(errorMessage(err, 'Could not upload that photo.'));
    } finally {
      setBusy(false);
    }
  };

  const thumbs = urls.length ? (
    <ul className={variant === 'composer' ? 'composer-thumbs' : 'image-picker-list'}>
      {urls.map((url) => (
        <li key={url}>
          <img src={url} alt="" />
          <button
            type="button"
            className={variant === 'composer' ? 'thumb-remove' : 'btn btn-text'}
            aria-label="Remove photo"
            onClick={() => {
              onChange(urls.filter((item) => item !== url));
              if (bucket === 'avatars') {
                setFileName('');
              }
            }}
          >
            {variant === 'composer' ? '×' : 'Remove'}
          </button>
        </li>
      ))}
    </ul>
  ) : null;

  if (variant === 'composer') {
    return (
      <div className="composer-photos">
        <input
          ref={inputRef}
          className="sr-only"
          type="file"
          accept="image/*"
          multiple={maxFiles > 1}
          disabled={busy || urls.length >= maxFiles}
          onChange={(event) => {
            void onFiles(event.target.files);
            event.target.value = '';
          }}
        />
        <button
          type="button"
          className="composer-photo-btn"
          title={`Add a photo, up to ${maxFiles}`}
          disabled={busy || urls.length >= maxFiles}
          onClick={() => inputRef.current?.click()}
        >
          <PhotoIcon />
          <span>{busy ? 'Uploading…' : 'Photo'}</span>
        </button>
        {urls.length ? (
          <span className="composer-photo-count">
            {urls.length}/{maxFiles}
          </span>
        ) : null}
        {thumbs}
        {error ? <p className="form-error">{error}</p> : null}
      </div>
    );
  }

  if (bucket === 'avatars') {
    return (
      <div className="image-picker image-picker-avatar">
        <p className="image-picker-heading" id={`${fileInputId}-label`}>
          Profile photo
        </p>
        <div className="file-picker">
          <input
            ref={inputRef}
            id={fileInputId}
            className="sr-only"
            type="file"
            accept="image/*"
            disabled={busy}
            aria-labelledby={`${fileInputId}-label`}
            onChange={(event) => {
              const files = event.target.files;
              setFileName(files?.[0]?.name ?? '');
              void onFiles(files);
              event.target.value = '';
            }}
          />
          <button
            type="button"
            className="btn btn-secondary file-picker-btn"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
          >
            {busy ? 'Uploading…' : urls.length ? 'Change photo' : 'Choose photo'}
          </button>
          <span className="file-picker-name">{fileName || (urls.length ? 'Photo added' : 'No file chosen')}</span>
        </div>
        <p className="fine">A square photo works best. It is resized in the browser before upload.</p>
        {urls.length ? (
          <div className="avatar-preview-row">
            <img className="avatar-preview" src={urls[0]} alt="" />
            <button
              type="button"
              className="btn btn-text"
              onClick={() => {
                onChange([]);
                setFileName('');
              }}
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="avatar-preview-row">
            <span className="avatar-preview avatar-preview-empty" aria-hidden="true">
              +
            </span>
          </div>
        )}
        {error ? <p className="form-error">{error}</p> : null}
      </div>
    );
  }

  return (
    <div className="image-picker">
      <label>
        Photos
        <input
          type="file"
          accept="image/*"
          multiple={maxFiles > 1}
          disabled={busy || urls.length >= maxFiles}
          onChange={(event) => {
            void onFiles(event.target.files);
            event.target.value = '';
          }}
        />
      </label>
      <p className="fine">Photos are resized in the browser before upload. Up to {maxFiles}.</p>
      {thumbs}
      {busy ? <p className="fine">Uploading…</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
};
