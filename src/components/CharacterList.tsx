'use client';
import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  CircularProgress,
  Typography,
  IconButton,
  Alert
} from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp } from '@mui/icons-material';
import CharacterCard from './CharacterCard';
import type { CharacterListProps } from '@/types/character';

export default function CharacterList({
  characters,
  loading = false,
  onCharacterClick
}: CharacterListProps) {
  const [visibleCount, setVisibleCount] = useState(9);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  // Safe array length check
  const charactersLength = characters?.length ?? 0;
  const safeCharacters = characters || [];

  // Reset visible count when characters change
  useEffect(() => {
    setVisibleCount(9);
    setShowScrollIndicator(true);
  }, [charactersLength]); // Use charactersLength instead of characters

  const loadMoreCharacters = useCallback(() => {
    setVisibleCount(prev => prev + 9);
  }, []);

  // Check if there are more characters to load (handle undefined)
  const hasMoreCharacters = charactersLength > visibleCount;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowScrollIndicator(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [visibleCount]);

  // Loading state
  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="300px"
        sx={{ background: 'linear-gradient(180deg, #000000 0%, #1A1A1A 100%)' }}
      >
        <CircularProgress
          size={60}
          thickness={4}
          sx={{
            color: '#FFE81F',
            animationDuration: '1.5s'
          }}
        />
      </Box>
    );
  }

  // Safer validations
  if (!safeCharacters || !Array.isArray(safeCharacters)) {
    return (
      <Box textAlign="center" py={8}>
        <Alert severity="error" sx={{ maxWidth: 400, margin: '0 auto', background: '#1A1A1A' }}>
          Error cargando personajes
        </Alert>
      </Box>
    );
  }

  if (charactersLength === 0) {
    return (
      <Box textAlign="center" py={8}>
        <Typography
          variant="h5"
          sx={{
            color: '#FFE81F',
            textShadow: '0 0 10px rgba(255, 232, 31, 0.5)'
          }}
        >
          No se encontraron personajes
        </Typography>
      </Box>
    );
  }

  const visibleCharacters = safeCharacters.slice(0, visibleCount);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #000000 0%, #1A1A1A 50%, #000000 100%)',
        position: 'relative',
        padding: { xs: 2, md: 4 }
      }}
    >
      {/* Centered Title */}
      <Box textAlign="center" mb={6}>
        <Typography
          variant="h3"
          sx={{
            color: '#FFE81F',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            marginBottom: 2,
            textShadow: `
      0 0 20px rgba(255, 232, 31, 0.7),
      0 0 40px rgba(255, 232, 31, 0.5)
    `,
            fontFamily: '"Orbitron", sans-serif',
            background: 'linear-gradient(45deg, #FFE81F, #FFF59D)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: {
              xs: '2rem',  // móvil
              sm: '2.5rem',
              md: '3rem',  // tablet
              lg: '3.5rem', // escritorio
            }
          }}
        >
          Personajes
        </Typography>

      </Box>

      {/* Centered 3x3 Grid */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(3, 1fr)'
          },
          gap: 3,
          maxWidth: '1200px',
          margin: '0 auto',
          justifyItems: 'center'
        }}
      >
        {visibleCharacters.map((character) => (
          <Box
            key={character.id}
            sx={{
              width: '100%',
              maxWidth: '350px',
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'translateY(-5px)'
              }
            }}
          >
            <CharacterCard
              character={character}
              onCharacterClick={onCharacterClick}
            />
          </Box>
        ))}
      </Box>

      {/* Infinite Scroll Indicator */}
      {hasMoreCharacters && (
        <Box
          textAlign="center"
          mt={6}
          sx={{
            animation: showScrollIndicator ? 'bounce 2s infinite' : 'fadeIn 0.5s ease',
            '@keyframes bounce': {
              '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
              '40%': { transform: 'translateY(-10px)' },
              '60%': { transform: 'translateY(-5px)' }
            }
          }}
        >
          <IconButton
            onClick={loadMoreCharacters}
            sx={{
              background: 'linear-gradient(45deg, #FFE81F, #FFF59D)',
              color: '#000000',
              padding: 2,
              '&:hover': {
                background: 'linear-gradient(45deg, #FFF59D, #FFE81F)',
                transform: 'scale(1.1)',
                boxShadow: '0 0 20px rgba(255, 232, 31, 0.5)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            <KeyboardArrowDown sx={{ fontSize: 40 }} />
          </IconButton>

          <Typography
            variant="body1"
            sx={{
              color: '#FFE81F',
              marginTop: 1,
              opacity: showScrollIndicator ? 1 : 0.7,
              transition: 'opacity 0.3s ease'
            }}
          >
            Cargar más personaje
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: '#FFFFFF',
              opacity: 0.6,
              marginTop: 0.5
            }}
          >
            Mostrando {visibleCharacters.length} de {charactersLength}
          </Typography>
        </Box>
      )}

      {/* Scroll-to-top arrow */}
      {visibleCount > 9 && (
        <Box
          sx={{
            position: 'fixed',
            bottom: 20,
            right: 20,
            zIndex: 1000
          }}
        >
          <IconButton
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            sx={{
              background: 'rgba(255, 232, 31, 0.9)',
              color: '#000000',
              padding: 1.5,
              '&:hover': {
                background: '#FFE81F',
                transform: 'scale(1.1)'
              },
              transition: 'all 0.3s ease',
              border: '2px solid #000000'
            }}
          >
            <KeyboardArrowUp sx={{ fontSize: 30 }} />
          </IconButton>
        </Box>
      )}

      {/* Background particle effect */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 50%, rgba(255, 232, 31, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 245, 157, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 40% 80%, rgba(255, 232, 31, 0.02) 0%, transparent 50%)
          `,
          pointerEvents: 'none',
          zIndex: -1
        }}
      />
    </Box>
  );
} 
