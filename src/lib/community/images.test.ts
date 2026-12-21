import { assertImageFile, fitWithin } from './images';

test('fitWithin scales the long edge', () => {
  expect(fitWithin(3200, 1600, 1600)).toEqual({ width: 1600, height: 800 });
  expect(fitWithin(800, 600, 1600)).toEqual({ width: 800, height: 600 });
});

test('assertImageFile rejects non-images and huge files', () => {
  const text = new File(['hello'], 'notes.txt', { type: 'text/plain' });
  expect(assertImageFile(text)).toMatch(/photo/);

  const huge = new File([new Uint8Array(12_000_001)], 'big.jpg', { type: 'image/jpeg' });
  expect(assertImageFile(huge)).toMatch(/12 MB/);
});
