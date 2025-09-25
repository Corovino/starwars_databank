// src/utils/imageUtils.ts
export const getCharacterImage = (characterId: string, characterName: string): string => {
  try {
    // Extraer el número del ID (cGVvcGxlOjE= → 1)
    const idNumber = characterId.replace('cGVvcGxlOj', '').replace('=', '');
    return `https://starwars-visualguide.com/assets/img/characters/${idNumber}.jpg`;
  } catch (error) {
    return getPlaceholderImage(characterId);
  }
};

export const getPlaceholderImage = (characterId: string, width: number = 400, height: number = 400): string => {
  const idNum = parseInt(characterId.replace(/\D/g, '')) || 1;
  return `https://picsum.photos/${width}/${height}?random=${idNum}`;
};

// Fallback para personajes específicos conocidos
export const getKnownCharacterImage = (characterName: string): string | null => {
  const knownCharacters: Record<string, string> = {
    'Luke Skywalker': 'https://example.com/luke.jpg',
    'Darth Vader': 'https://example.com/vader.jpg',
    // Agregar más mapeos según necesites
  };
  
  return knownCharacters[characterName] || null;
};