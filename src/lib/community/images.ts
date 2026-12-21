export type CompressOptions = {
  maxEdge: number;
  maxBytes: number;
  quality: number;
};

export const fitWithin = (
  width: number,
  height: number,
  maxEdge: number,
): { width: number; height: number } => {
  const longest = Math.max(width, height);
  if (longest <= maxEdge) {
    return { width, height };
  }
  const scale = maxEdge / longest;
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
};

export const assertImageFile = (file: File): string | null => {
  if (!file.type.startsWith('image/')) {
    return 'Choose a photo file.';
  }
  if (file.size > 12_000_000) {
    return 'That photo is too large to process. Try one under 12 MB.';
  }
  return null;
};

const loadImage = (file: File): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read that photo.'));
    };
    image.src = url;
  });

const canvasToBlob = (canvas: HTMLCanvasElement, quality: number): Promise<Blob> =>
  new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Could not compress that photo.'));
          return;
        }
        resolve(blob);
      },
      'image/jpeg',
      quality,
    );
  });

export const compressImage = async (file: File, options: CompressOptions): Promise<Blob> => {
  const problem = assertImageFile(file);
  if (problem) {
    throw new Error(problem);
  }

  const image = await loadImage(file);
  const size = fitWithin(image.naturalWidth, image.naturalHeight, options.maxEdge);
  const canvas = document.createElement('canvas');
  canvas.width = size.width;
  canvas.height = size.height;
  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Could not compress that photo.');
  }
  context.drawImage(image, 0, 0, size.width, size.height);

  let quality = options.quality;
  let blob = await canvasToBlob(canvas, quality);
  while (blob.size > options.maxBytes && quality > 0.5) {
    quality -= 0.08;
    blob = await canvasToBlob(canvas, quality);
  }
  if (blob.size > options.maxBytes) {
    throw new Error('That photo is still too large after compression. Try a smaller image.');
  }
  return blob;
};
