// src/components/CharacterCard.tsx
'use client';
import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import type { CharacterCardProps } from '@/types/character';

export default function CharacterCard({ 
  character, 
  onCharacterClick 
}: CharacterCardProps) {
  
  if (!character) {
    return null;
  }

  return (
    <Card 
      sx={{ 
        background: 'linear-gradient(145deg, #1A1A1A, #2D2D2D)',
        border: '2px solid #FFE81F',
        borderRadius: 2,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 10px 25px rgba(255, 232, 31, 0.3)',
        },
      }}
    >
      <CardContent sx={{ color: 'white' }}>
        <Typography variant="h6" gutterBottom sx={{ color: '#FFE81F' }}>
          {character.name || 'Nombre desconocido'}
        </Typography>
        
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2">
            Año de nacimiento: {character.birthYear ?? 'Desconocido'}
          </Typography>
          <Typography variant="body2">
            Género: {character.gender ?? 'Desconocido'}
          </Typography>
        </Box>

        <Button 
          variant="contained" 
          fullWidth
          sx={{
            backgroundColor: '#FFE81F',
            color: 'black',
            fontWeight: 'bold',
            '&:hover': {
              backgroundColor: '#FFF59D',
            },
          }}
          onClick={() => onCharacterClick(character)}
        >
          VER DETALLES
        </Button>
      </CardContent>
    </Card>
  );
}