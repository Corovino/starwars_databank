import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CharacterCard from '@/components/CharacterCard';
import type { Character } from '@/types/character';

describe('CharacterCard', () => {
  const mockCharacter: Character = {
    id: '1',
    name: 'Luke Skywalker',
    birthYear: '19BBY',
    gender: 'male',
  };

  const mockOnClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders character data correctly', () => {
    render(<CharacterCard character={mockCharacter} onCharacterClick={mockOnClick} />);

    expect(screen.getByText('Luke Skywalker')).toBeInTheDocument();
    expect(screen.getByText(/Año de nacimiento: 19BBY/)).toBeInTheDocument();
    expect(screen.getByText(/Género: male/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /ver detalles/i })).toBeInTheDocument();
  });

  it('calls onCharacterClick when button is clicked', () => {
    render(<CharacterCard character={mockCharacter} onCharacterClick={mockOnClick} />);

    fireEvent.click(screen.getByRole('button', { name: /ver detalles/i }));

    expect(mockOnClick).toHaveBeenCalledTimes(1);
    expect(mockOnClick).toHaveBeenCalledWith(mockCharacter);
  });

  it('renders fallback values when fields are missing', () => {
    const incompleteCharacter = { id: '2' } as Character;

    render(<CharacterCard character={incompleteCharacter} onCharacterClick={mockOnClick} />);

    expect(screen.getByText(/Nombre desconocido/)).toBeInTheDocument();
    expect(screen.getByText(/Año de nacimiento: Desconocido/)).toBeInTheDocument();
    expect(screen.getByText(/Género: Desconocido/)).toBeInTheDocument();
  });

  it('returns null when character is not provided', () => {
    const { container } = render(<CharacterCard character={null as any} onCharacterClick={mockOnClick} />);
    expect(container.firstChild).toBeNull();
  });
});
