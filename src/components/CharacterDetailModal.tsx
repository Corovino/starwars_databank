// src/components/CharacterDetailModal.tsx
'use client';
import { useState } from 'react';
import {
  Modal,
  Box,
  Typography,
  IconButton,
  Chip,
  Stack,
  Divider,
  CardMedia,
  CircularProgress,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import type { CharacterDetailModalProps } from '@/types/character';

const getCharacterImage = (characterId: string): string => {
  const idNumber = characterId.replace('cGVvcGxlOj', '').replace('=', '');
  return `https://starwars-visualguide.com/assets/img/characters/${idNumber}.jpg`;
};

// Function to get random poster image (01.jpeg to 12.jpeg)
const getRandomPosterImage = (): string => {
  const randomNumber = Math.floor(Math.random() * 12) + 1;
  const paddedNumber = randomNumber.toString().padStart(2, '0');
  return `/images/${paddedNumber}.jpeg`;
};

export default function CharacterDetailModal({
  open,
  character,
  onClose
}: CharacterDetailModalProps) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  if (!character) return null;

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const imageSrc = imageError ? getRandomPosterImage() : getCharacterImage(character.id);

  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        backdropFilter: 'blur(5px)',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: { xs: '95%', sm: '90%', md: '800px' }, // Increased width for side-by-side layout
          maxHeight: '85vh',
          overflow: 'auto',
          background: `
            linear-gradient(135deg, 
              rgba(26, 26, 26, 0.95) 0%,
              rgba(45, 45, 45, 0.98) 50%,
              rgba(26, 26, 26, 0.95) 100%
            )
          `,
          border: '2px solid transparent',
          borderRadius: '12px',
          backgroundImage: `
            linear-gradient(rgba(26, 26, 26, 0.95), rgba(26, 26, 26, 0.95)),
            linear-gradient(45deg, 
              #FFE81F 0%, 
              #FFF59D 25%, 
              #FFE81F 50%, 
              #FFF59D 75%, 
              #FFE81F 100%
            )
          `,
          backgroundOrigin: 'border-box',
          backgroundClip: 'content-box, border-box',
          boxShadow: `
            0 0 30px rgba(255, 232, 31, 0.3),
            0 0 60px rgba(255, 232, 31, 0.2),
            inset 0 0 20px rgba(255, 232, 31, 0.1)
          `,
          animation: 'saberGlow 2s ease-in-out infinite alternate',
          '@keyframes saberGlow': {
            '0%': {
              boxShadow: `
                0 0 20px rgba(255, 232, 31, 0.3),
                0 0 40px rgba(255, 232, 31, 0.2),
                inset 0 0 15px rgba(255, 232, 31, 0.1)
              `,
            },
            '100%': {
              boxShadow: `
                0 0 40px rgba(255, 232, 31, 0.5),
                0 0 80px rgba(255, 232, 31, 0.3),
                inset 0 0 25px rgba(255, 232, 31, 0.2)
              `,
            },
          },
        }}
      >
        {/* Light particles effect */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 80%, rgba(255, 232, 31, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(255, 245, 157, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(255, 232, 31, 0.05) 0%, transparent 50%)
            `,
            borderRadius: '10px',
            pointerEvents: 'none',
          }}
        />

        {/* Star Wars style header */}
        <Box
          sx={{
            background: `
              linear-gradient(90deg, 
                transparent 0%,
                rgba(255, 232, 31, 0.1) 50%,
                transparent 100%
              )
            `,
            padding: { xs: 2, md: 3 },
            borderBottom: '1px solid rgba(255, 232, 31, 0.3)',
            position: 'relative',
          }}
        >
          <Typography
            variant="h4"
            sx={{
              color: '#FFE81F',
              fontWeight: 'bold',
              textAlign: 'center',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              fontSize: { xs: '1.5rem', md: '2rem' },
              textShadow: `
                0 0 10px rgba(255, 232, 31, 0.5),
                0 0 20px rgba(255, 232, 31, 0.3)
              `,
              fontFamily: '"Orbitron", sans-serif',
            }}
          >
            {character.name}
          </Typography>

          <IconButton
            onClick={onClose}
            sx={{
              position: 'absolute',
              right: { xs: 8, md: 16 },
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#FFE81F',
              background: 'rgba(0, 0, 0, 0.5)',
              border: '1px solid rgba(255, 232, 31, 0.3)',
              '&:hover': {
                background: 'rgba(255, 232, 31, 0.1)',
                border: '1px solid #FFE81F',
                boxShadow: '0 0 15px rgba(255, 232, 31, 0.5)',
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Content - Side by side layout */}
        <Box sx={{ padding: { xs: 2, md: 3 } }}>
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, // Side by side on desktop
            gap: 3,
            alignItems: 'start',
          }}>
            {/* Character image on the left */}
            <Box sx={{
              position: 'relative',
              textAlign: 'center',
            }}>
              {imageLoading && (
                <Box sx={{
                  height: 400,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(0, 0, 0, 0.3)',
                  borderRadius: '8px',
                }}>
                  <CircularProgress sx={{ color: '#FFE81F' }} />
                </Box>
              )}

              <CardMedia
                component="img"
                image={imageSrc}
                alt={character.name}
                onLoad={() => setImageLoading(false)}
                onError={handleImageError}
                sx={{
                  display: imageLoading ? 'none' : 'block',
                  width: '100%',
                  height: 400,
                  objectFit: 'cover',
                  borderRadius: '8px',
                  border: '2px solid rgba(255, 232, 31, 0.3)',
                  boxShadow: '0 0 20px rgba(255, 232, 31, 0.2)',
                }}
              />
            </Box>

            {/* Information on the right */}
            <Box sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
              height: '100%',
            }}>
              {/* Basic Information - Top right */}
              <Box sx={{
                background: 'rgba(255, 232, 31, 0.05)',
                padding: 3,
                borderRadius: '8px',
                border: '1px solid rgba(255, 232, 31, 0.2)',
                flex: 1,
              }}>
                <Typography variant="h5" sx={{
                  color: '#FFE81F',
                  marginBottom: 2,
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}>
                  Información Básica
                </Typography>
                <Stack spacing={2}>
                  <Typography variant="body1" sx={{ color: '#FFFFFF' }}>
                    <strong>Año de nacimiento:</strong> {character.birthYear || 'Desconocido'}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#FFFFFF' }}>
                    <strong>Género:</strong> {character.gender || 'Desconocido'}
                  </Typography>
                  {character.height && (
                    <Typography variant="body1" sx={{ color: '#FFFFFF' }}>
                      <strong>Altura:</strong> {character.height} cm
                    </Typography>
                  )}
                  {character.mass && (
                    <Typography variant="body1" sx={{ color: '#FFFFFF' }}>
                      <strong>Peso:</strong> {character.mass} kg
                    </Typography>
                  )}

                </Stack>
              </Box>

              {/* Species and Origin - Bottom right */}
              <Box sx={{
                background: 'rgba(255, 232, 31, 0.05)',
                padding: 3,
                borderRadius: '8px',
                border: '1px solid rgba(255, 232, 31, 0.2)',
                flex: 1,
              }}>
                <Typography variant="h5" sx={{
                  color: '#FFE81F',
                  marginBottom: 2,
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}>
                  Especie y Origen
                </Typography>
                <Stack spacing={2}>
                  {character.species?.name ? (
                    <Typography variant="body1" sx={{ color: '#FFFFFF' }}>
                      <strong>Especie:</strong> {character.species.name}
                    </Typography>
                  ) : (
                    <Typography variant="body1" sx={{ color: '#FFFFFF', fontStyle: 'italic' }}>
                      <strong>Especie:</strong> Humana
                    </Typography>
                  )}
                  {character.homeworld?.name ? (
                    <Typography variant="body1" sx={{ color: '#FFFFFF' }}>
                      <strong>Planeta natal:</strong> {character.homeworld.name}
                    </Typography>
                  ) : (
                    <Typography variant="body1" sx={{ color: '#FFFFFF', fontStyle: 'italic' }}>
                      <strong>Planeta natal:</strong> Desconocido
                    </Typography>
                  )}
                </Stack>
              </Box>
            </Box>
          </Box>

          <Divider sx={{
            borderColor: 'rgba(255, 232, 31, 0.3)',
            background: 'linear-gradient(90deg, transparent, #FFE81F, transparent)',
            height: '1px',
            my: 3,
          }} />

          {/* Films section - Full width below */}
          {character.filmConnection?.films && character.filmConnection.films.length > 0 && (
            <Box>
              <Typography variant="h5" sx={{
                color: '#FFE81F',
                marginBottom: 2,
                textAlign: 'center',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}>
                Apariciones en Películas
              </Typography>
              <Stack spacing={2}>
                {character.filmConnection.films.map((film, index) => (
                  <Box
                    key={index}
                    sx={{
                      background: 'rgba(255, 232, 31, 0.03)',
                      padding: 2,
                      borderRadius: '6px',
                      border: '1px solid rgba(255, 232, 31, 0.1)',
                    }}
                  >
                    <Typography variant="h6" sx={{ color: '#FFE81F', marginBottom: 1 }}>
                      {film.title}
                    </Typography>
                    {film.director && (
                      <Typography variant="body2" sx={{ color: '#CCCCCC' }}>
                        <strong>Director:</strong> {film.director}
                      </Typography>
                    )}
                    {film.releaseDate && (
                      <Typography variant="body2" sx={{ color: '#CCCCCC' }}>
                        <strong>Fecha de estreno:</strong> {film.releaseDate}
                      </Typography>
                    )}
                  </Box>
                ))}
              </Stack>
            </Box>
          )}
        </Box>
      </Box>
    </Modal>
  );
}