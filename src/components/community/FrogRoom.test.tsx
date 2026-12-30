import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FrogRoom } from './FrogRoom';
import { createFrog } from '../../lib/community/api';
import { FrogRoomFrog } from '../../lib/community/types';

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

const existingFrog: FrogRoomFrog = {
  id: 'frog-existing',
  owner_id: 'owner-1',
  nickname: 'Blue',
  species: 'Azure dart frog',
  morph: 'azureus',
  photo_url: null,
  acquired_on: null,
  breeder: null,
  notes: null,
  deleted_at: null,
  created_at: '2026-12-30T00:00:00.000Z',
};

const renderOwnerRoom = (frogs: FrogRoomFrog[] = []) =>
  render(
    <FrogRoom ownerId="owner-1" isOwner frogs={frogs} vivariums={[]} onChange={() => undefined} />,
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

  it('lets the owner type any species and morph with no preset dropdowns', () => {
    renderOwnerRoom();

    const species = screen.getByLabelText('Species') as HTMLInputElement;
    const morph = screen.getByLabelText('Morph') as HTMLInputElement;

    expect(species.tagName).toBe('INPUT');
    expect(morph.tagName).toBe('INPUT');
    expect(species.getAttribute('list')).toBeNull();
    expect(morph.getAttribute('list')).toBeNull();
    expect(document.querySelector('#frog-room select')).toBeNull();
    expect(document.querySelector('datalist')).toBeNull();
    expect(screen.queryByLabelText('Species name')).toBeNull();
    expect(screen.queryByText('Other / free text')).toBeNull();
    expect(screen.queryByText('Azure dart frog')).toBeNull();
    expect(screen.queryByText('Bumblebee dart frog')).toBeNull();
    expect(screen.queryByText('Mint terribilis')).toBeNull();

    species.focus();
    userEvent.type(species, 'Ranitomeya imitator');
    userEvent.type(morph, 'tarapoto');

    expect(species.value).toBe('Ranitomeya imitator');
    expect(document.activeElement).toBe(morph);
    expect(morph.value).toBe('tarapoto');
  });

  it('saves typed species and morph to the same frog fields', async () => {
    renderOwnerRoom();

    userEvent.type(screen.getByLabelText('Nickname'), 'Pip');
    userEvent.type(screen.getByLabelText('Species'), 'Ranitomeya imitator');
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

  it('still displays species and morph already stored on existing frogs', () => {
    renderOwnerRoom([existingFrog]);

    expect(screen.getByText('Blue')).toBeTruthy();
    expect(screen.getByText('Azure dart frog')).toBeTruthy();
    expect(screen.getByText('azureus')).toBeTruthy();
  });
});
