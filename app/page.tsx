// src/app/page.tsx
'use client';
import { useState, useEffect, useMemo } from 'react';
import { Box } from '@mui/material';
import HeroSection from '@/components/HeroSection';
import CharacterList from '@/components/CharacterList';
import CharacterDetailModal from '@/components/CharacterDetailModal';
import { fetchCharacters } from '@/services/characterService';
import type { Character, CharacterWithDetails } from '@/types/character';

export default function Home() {
  const [characters, setCharacters] = useState<readonly Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterWithDetails | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  
  useEffect(() => {
    const loadCharacters = async () => {
      try {
        const data = await fetchCharacters();
        setCharacters(data || []);
      } catch (error) {
        console.error('Error loading characters:', error);
        setCharacters([]);
      } finally {
        setLoading(false);
      }
    };

    loadCharacters();
  }, []);

  
  const filteredCharacters = useMemo(() => {
    if (!searchQuery.trim()) return characters || [];
    
    return (characters || []).filter(character =>
      character.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [characters, searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCharacterClick = (character: Character) => {
    setSelectedCharacter(character as CharacterWithDetails);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedCharacter(null);
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#000000' }}>
      
      <HeroSection onSearch={handleSearch} />
      
      
      <Box sx={{ py: 4 }}>
        <CharacterList 
          characters={filteredCharacters}
          loading={loading}
          onCharacterClick={handleCharacterClick}
          
        />
      </Box>

      
      <CharacterDetailModal 
        open={modalOpen}
        character={selectedCharacter}
        onClose={handleCloseModal}
        
      />
    </Box>
  );
}