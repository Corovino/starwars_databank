// src/components/__tests__/CharacterList.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import CharacterList from '@/components/CharacterList';
import type { Character } from '@/types/character';

// Mock CharacterCard to simplify tests
jest.mock('../CharacterCard', () => {
  return function MockCharacterCard({ character, onCharacterClick }: any) {
    return (
      <div data-testid="character-card">
        <span>{character.name}</span>
        <button onClick={() => onCharacterClick(character)}>Details</button>
      </div>
    );
  };
});

describe('CharacterList Component', () => {
  const mockCharacters: Character[] = Array.from({ length: 12 }, (_, i) => ({
    id: `${i}`,
    name: `Character ${i}`,
    birthYear: `19BBY`,
    gender: 'male',
  }));

  it('shows a loading spinner when loading is true', () => {
    render(<CharacterList characters={[]} loading={true} onCharacterClick={jest.fn()} />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('shows an error alert if characters is invalid', () => {
    render(<CharacterList characters={null as any} onCharacterClick={jest.fn()} />);
    expect(screen.getByText(/Error al cargar los personajes/i)).toBeInTheDocument();
  });

  it('shows a message if no characters are found', () => {
    render(<CharacterList characters={[]} onCharacterClick={jest.fn()} />);
    expect(screen.getByText(/No se encontraron personajes/i)).toBeInTheDocument();
  });

  it('renders character cards when characters are provided', () => {
    render(<CharacterList characters={mockCharacters} onCharacterClick={jest.fn()} />);
    expect(screen.getAllByTestId('character-card').length).toBeGreaterThan(0);
  });

  it('loads more characters when "load more" button is clicked', () => {
    render(<CharacterList characters={mockCharacters} onCharacterClick={jest.fn()} />);
    // Initially should show 9
    expect(screen.getAllByTestId('character-card')).toHaveLength(9);

    fireEvent.click(screen.getByRole('button', { name: '' })); // The IconButton has no text, but it's the only button here
    expect(screen.getAllByTestId('character-card')).toHaveLength(12);
  });

  it('calls onCharacterClick when a card button is clicked', () => {
    const handleClick = jest.fn();
    render(<CharacterList characters={mockCharacters} onCharacterClick={handleClick} />);
    fireEvent.click(screen.getAllByText(/Details/i)[0]);
    expect(handleClick).toHaveBeenCalledWith(mockCharacters[0]);
  });
});
