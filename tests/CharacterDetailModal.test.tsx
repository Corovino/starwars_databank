import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CharacterDetailModal from '@/components/CharacterDetailModal';
import type { CharacterDetailModalProps } from '@/types/character';

describe('CharacterDetailModal', () => {
  const baseCharacter: CharacterDetailModalProps['character'] = {
    id: 'cGVvcGxlOj1=',
    name: 'Luke Skywalker',
    birthYear: '19BBY',
    gender: 'male',
    height: 172,
    mass: 77,
    homeworld: { name: 'Tatooine' },
    filmConnection: {
      films: [
        {
          title: 'A New Hope',
          director: 'George Lucas',
          releaseDate: '1977-05-25',
        },
      ],
    },
  };

  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns null when character is not provided', () => {
    const { container } = render(
      <CharacterDetailModal open={true} character={null as any} onClose={mockOnClose} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders character name and basic info', () => {
    render(<CharacterDetailModal open={true} character={baseCharacter} onClose={mockOnClose} />);

    expect(screen.getByText(/Luke Skywalker/i)).toBeInTheDocument();
    expect(screen.getByText(/Año de nacimiento:/)).toHaveTextContent('19BBY');
    expect(screen.getByText(/Género:/)).toHaveTextContent('male');
    expect(screen.getByText(/Altura:/)).toHaveTextContent('172');
    expect(screen.getByText(/Peso:/)).toHaveTextContent('77');
  });

  it('calls onClose when close button is clicked', () => {
    render(<CharacterDetailModal open={true} character={baseCharacter} onClose={mockOnClose} />);
    fireEvent.click(screen.getByRole('button'));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('renders fallback species and homeworld if missing', () => {
    const fallbackCharacter = { ...baseCharacter, species: null, homeworld: null };
    render(<CharacterDetailModal open={true} character={fallbackCharacter} onClose={mockOnClose} />);

    expect(screen.getByText(/Especie:/)).toHaveTextContent(/Humana/);
    expect(screen.getByText(/Planeta natal:/)).toHaveTextContent(/Desconocido/);
  });

  it('renders film section when films exist', () => {
    render(<CharacterDetailModal open={true} character={baseCharacter} onClose={mockOnClose} />);
    expect(screen.getByText(/Apariciones en Películas/i)).toBeInTheDocument();
    expect(screen.getByText(/A New Hope/)).toBeInTheDocument();
    expect(screen.getByText(/George Lucas/)).toBeInTheDocument();
  });

  it('handles image load and error states', () => {
    render(<CharacterDetailModal open={true} character={baseCharacter} onClose={mockOnClose} />);
    const image = screen.getByRole('img');

    // Trigger load → loader desaparece
    fireEvent.load(image);
    expect(image).toBeVisible();

    // Trigger error → debería cambiar a poster aleatorio
    fireEvent.error(image);
    expect(image).toHaveAttribute('src', expect.stringMatching(/\/images\/\d{2}\.jpeg$/));
  });
});
