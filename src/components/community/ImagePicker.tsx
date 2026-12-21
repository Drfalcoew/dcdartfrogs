import React, { useState } from 'react';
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
};

export const ImagePicker: React.FC<ImagePickerProps> = ({ userId, bucket, maxFiles, urls, onChange }) => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const limits =
    bucket === 'avatars' ? IMAGE_LIMITS.avatar : bucket === 'forum' ? IMAGE_LIMITS.forum : IMAGE_LIMITS.listing;

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) {
      return;
    }
    setBusy(true);
    setError('');
    try {
      const next = [...urls];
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
      <p className="fine">
        Photos are resized in the browser before upload. Up to {maxFiles}.
      </p>
      {urls.length ? (
        <ul className="image-picker-list">
          {urls.map((url) => (
            <li key={url}>
              <img src={url} alt="" />
              <button type="button" className="btn btn-text" onClick={() => onChange(urls.filter((item) => item !== url))}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {busy ? <p className="fine">Uploading…</p> : null}
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
};
