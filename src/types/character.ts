
export interface Character {
  readonly id: string;
  readonly name: string;
  readonly birthYear?: string | null;
  readonly gender?: string | null;
  readonly height?: number | null;
  readonly mass?: number | null;
}

export interface Film {
  readonly title?: string | null;
  readonly director?: string | null;
  readonly releaseDate?: string | null;
}

export interface Planet {
  readonly name?: string | null;
}


export interface Species {
  readonly name?: string | null;
}

export interface CharacterWithDetails extends Character {
  readonly filmConnection?: {
    readonly films?: readonly Film[] | null;
  } | null;
  readonly homeworld?: {
    readonly name?: string | null;
  } | null;
  
  readonly species?: {
    readonly name?: string | null;
  } | null;
}

export interface CharactersResponse {
  readonly allPeople?: {
    readonly people?: readonly Character[] | null;
  } | null;
}

export interface CharacterDetailResponse {
  readonly person?: CharacterWithDetails | null;
}


export interface CharacterCardProps {
  readonly character: Character;
  readonly onCharacterClick: (character: Character) => void;
}

export interface CharacterListProps {
  readonly characters?: readonly Character[]; 
  readonly onCharacterClick: (character: Character) => void;
  readonly loading?: boolean;
}

export interface CharacterDetailModalProps {
  readonly open: boolean;
  readonly character: CharacterWithDetails | null;
  readonly onClose: () => void;
}