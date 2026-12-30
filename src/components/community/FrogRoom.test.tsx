import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FrogRoom } from './FrogRoom';
import { createFrog } from '../../lib/community/api';

jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ profile: { role: 'member' } }),
}));

jest.mock('../../lib/community/api', () => ({
  createFrog: jest.fn(),
  createVivarium: jest.fn(),
  enterFotw: jest.fn(),
  softDeleteFrog: jest.fn(),
  softDeleteVivarium: jest.fn(),
}));

jest.mock('./ImagePicker', () => ({
  ImagePicker: () => null,
}));

jest.mock('./ReportForm', () => ({
  ReportForm: () => null,
}));

const mockedCreateFrog = createFrog as jest.MockedFunction<typeof createFrog>;

const renderOwnerRoom = () =>
  render(
    <FrogRoom ownerId="owner-1" isOwner frogs={[]} vivariums={[]} onChange={() => undefined} />,
  );

describe('FrogRoom add form', () => {
  beforeEach(() => {
    mockedCreateFrog.mockReset();
    mockedCreateFrog.mockResolvedValue({
      id: 'frog-1',
      owner_id: 'owner-1',
      nickname: 'Pip',
      species: 'Ranitomeya imitator',
      morph: 'tarapoto',
      photo_url: null,
      acquired_on: null,
      breeder: null,
      notes: null,
      deleted_at: null,
      created_at: '2026-12-30T00:00:00.000Z',
    });
  });

  it('lets the owner type a free-text species name without closing the field', () => {
    renderOwnerRoom();

    userEvent.selectOptions(screen.getByLabelText('Species'), 'Other / free text');

    const speciesName = screen.getByLabelText('Species name') as HTMLInputElement;
    speciesName.focus();
    userEvent.type(speciesName, 'Ranitomeya imitator');

    expect(screen.getByLabelText('Species name')).toBe(speciesName);
    expect(speciesName.value).toBe('Ranitomeya imitator');
    expect(document.activeElement).toBe(speciesName);
    expect((screen.getByLabelText('Species') as HTMLSelectElement).value).toBe('Other / free text');
  });

  it('keeps morph as a plain text field with no preset suggestions', () => {
    renderOwnerRoom();

    const morph = screen.getByLabelText('Morph') as HTMLInputElement;
    expect(morph.tagName).toBe('INPUT');
    expect(morph.getAttribute('list')).toBeNull();
    expect(document.querySelector('datalist')).toBeNull();
    expect(document.querySelectorAll('#frog-room select')).toHaveLength(1);
  });

  it('saves a typed species name and morph', async () => {
    renderOwnerRoom();

    userEvent.type(screen.getByLabelText('Nickname'), 'Pip');
    userEvent.selectOptions(screen.getByLabelText('Species'), 'Other / free text');
    userEvent.type(screen.getByLabelText('Species name'), 'Ranitomeya imitator');
    userEvent.type(screen.getByLabelText('Morph'), 'tarapoto');
    userEvent.click(screen.getByRole('button', { name: 'Save frog' }));

    await waitFor(() => {
      expect(mockedCreateFrog).toHaveBeenCalledWith(
        expect.objectContaining({
          nickname: 'Pip',
          species: 'Ranitomeya imitator',
          morph: 'tarapoto',
        }),
      );
    });
  });
});
