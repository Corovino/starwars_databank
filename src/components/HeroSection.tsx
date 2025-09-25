
'use client';
import { 
  Box, 
  Typography, 
  TextField, 
  InputAdornment, 
  Container,
  alpha 
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface HeroSectionProps {
  readonly onSearch: (query: string) => void;
}

// Constants for better maintainability
const COLORS = {
  primary: '#FFE81F',
  secondary: '#FFF59D',
  white: '#FFFFFF',
  black: '#000000',
} as const;

const ANIMATION = {
  crawlDuration: '90s',
  twinkleDuration: '8s',
} as const;

const TYPOGRAPHY = {
  title: {
    color: COLORS.primary,
    textShadow: `
      0 0 10px rgba(255, 232, 31, 0.8),
      0 0 20px rgba(255, 232, 31, 0.6),
      0 0 30px rgba(255, 232, 31, 0.4)
    `,
    fontSize: { 
      xs: '2rem', 
      sm: '3rem', 
      md: '3.5rem',
      lg: '4rem'
    },
    fontWeight: 900,
    letterSpacing: { xs: '0.2em', md: '0.3em' },
    fontFamily: '"Orbitron", sans-serif',
    lineHeight: 1.1,
  },
  subtitle: {
    color: COLORS.white,
    fontSize: { xs: '0.9rem', md: '1.1rem' },
    fontWeight: 300,
    letterSpacing: '0.1em',
    opacity: 0.9,
  },
  crawlText: {
    color: COLORS.primary,
    textTransform: 'uppercase' as const,
    margin: 0,
  }
} as const;

const LAYOUT = {
  container: {
    height: { xs: '60vh', md: '70vh', lg: '80vh' },
    paddingTop: { xs: '5vh', md: '8vh' },
  },
  margins: {
    small: { xs: 2, md: 3 },
    medium: { xs: 2, md: 3 },
  }
} as const;

// Star Field Background Component
const StarField = () => {
  const starPositions = [
    '5% 10%', '10% 20%', '15% 30%', '20% 40%', '25% 50%',
    '30% 60%', '35% 70%', '40% 80%', '45% 90%', '50% 95%',
    '55% 85%', '60% 75%', '65% 65%', '70% 55%', '75% 45%',
    '80% 35%', '85% 25%', '90% 15%', '95% 5%'
  ];

  const starGradients = starPositions.map((position, index) => {
    const colors = [COLORS.white, COLORS.primary, COLORS.secondary];
    const color = colors[index % colors.length];
    return `radial-gradient(1px 1px at ${position}, ${color}, transparent)`;
  }).join(',');

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(ellipse at center, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 40%, rgba(0,0,0,0.8) 100%),
          radial-gradient(circle at 20% 50%, rgba(255,232,31,0.1) 0%, transparent 40%),
          radial-gradient(circle at 80% 20%, rgba(255,232,31,0.1) 0%, transparent 40%),
          radial-gradient(circle at 40% 80%, rgba(255,232,31,0.1) 0%, transparent 40%)
        `,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: starGradients,
          animation: `twinkle ${ANIMATION.twinkleDuration} ease-in-out infinite alternate`,
          '@keyframes twinkle': {
            '0%': { opacity: 0.3 },
            '100%': { opacity: 0.8 }
          }
        }
      }}
    />
  );
};

// Star Wars Crawl Component
const StarWarsCrawl = () => {
   const crawlContent = [
    {
      type: 'episode' as const,
      text: 'Episode LQN'
    },
    {
      type: 'title' as const,
      text: 'A NEW CHALLENGE'
    },
    {
      type: 'paragraph' as const,
      text: 'In a distant sector of the digital galaxy, the legendary team of LQN has summoned a new challenger, granting him the honor of presenting his skills through a test forged in code and imagination.'
    },
    {
      type: 'paragraph' as const,
      text: 'The developer, guided by passion and the Force of creativity, embraced the mission with joy. Though he knows there are details yet to be refined, this journey reveals a glimpse of the power he can bring to the alliance.'
    },
    {
      type: 'paragraph' as const,
      text: 'Now, with this message transmitted across the stars, he stands ready to join forces with the noble rebels of LQN. May the Force be with them, always…'
    }
  
  ];

  const getTextStyles = (type: string) => {
    switch (type) {
      case 'episode':
        return {
          fontSize: { xs: '1em', md: '1.2em' },
          marginBottom: 0,
        };
      case 'title':
        return {
          fontSize: { xs: '1.6em', md: '2em' },
          margin: '0 0 60px 0',
          textShadow: '0 0 15px rgba(255, 232, 31, 0.9)',
        };
      case 'paragraph':
        return {
          fontSize: { xs: '0.7em', md: '0.8em' },
          marginBottom: { xs: '15px', md: '25px' },
          textAlign: 'justify' as const,
        };
      default:
        return {};
    }
  };

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        color: COLORS.primary,
        fontFamily: '"Pathway Gothic One", sans-serif',
        fontWeight: 600,
        letterSpacing: { xs: '3px', md: '6px' },
        lineHeight: '150%',
        perspective: '400px',
        textAlign: 'center',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      {/* Fade effects */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '30%',
          backgroundImage: 'linear-gradient(0deg, transparent, black 90%)',
          zIndex: 2,
        }}
      />
      
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '20%',
          backgroundImage: 'linear-gradient(180deg, transparent, black 90%)',
          zIndex: 2,
        }}
      />

      {/* Crawl content */}
      <Box
        sx={{
          position: 'relative',
          width: { xs: '95%', md: '90%', lg: '85%' },
          maxWidth: '1400px',
          top: '80%',
          transformOrigin: '50% 100%',
          animation: `crawl ${ANIMATION.crawlDuration} linear infinite`,
          '@keyframes crawl': {
            '0%': {
              top: '80%',
              transform: 'rotateX(20deg) translateZ(0)',
            },
            '100%': { 
              top: '-150%',
              transform: 'rotateX(25deg) translateZ(-1200px)',
            },
          },
        }}
      >
        <Box
          sx={{
            fontSize: { xs: '220%', md: '300%', lg: '380%' },
            textAlign: 'center',
            marginBottom: { xs: '30px', md: '60px' },
          }}
        >
          {crawlContent.slice(0, 2).map((item, index) => (
            <Typography
              key={index}
              component={item.type === 'title' ? 'h1' : 'p'}
              sx={{
                ...TYPOGRAPHY.crawlText,
                ...getTextStyles(item.type),
              }}
            >
              {item.text}
            </Typography>
          ))}
        </Box>

        {crawlContent.slice(2).map((item, index) => (
          <Typography
            key={index}
            component="p"
            sx={{
              ...TYPOGRAPHY.crawlText,
              ...getTextStyles(item.type),
            }}
          >
            {item.text}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};

// Search Input Component
const SearchInput = ({ onSearch }: { onSearch: (query: string) => void }) => {
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(event.target.value);
  };

  return (
    <Box sx={{ maxWidth: '600px', margin: '0 auto' }}>
      <TextField
        fullWidth
        placeholder="Search characters by name..."
        variant="outlined"
        onChange={handleSearchChange}
        sx={{
          '& .MuiOutlinedInput-root': {
            backgroundColor: alpha(COLORS.black, 0.8),
            color: COLORS.white,
            borderRadius: '50px',
            '& fieldset': {
              borderColor: COLORS.primary,
              borderWidth: '2px',
            },
            '&:hover fieldset': {
              borderColor: COLORS.secondary,
            },
            '&.Mui-focused fieldset': {
              borderColor: COLORS.primary,
              boxShadow: '0 0 20px rgba(255, 232, 31, 0.3)',
            },
          },
          '& .MuiInputBase-input': {
            padding: { xs: '12px 20px', md: '16px 24px' },
            fontSize: { xs: '1rem', md: '1.1rem' },
            '&::placeholder': {
              color: alpha(COLORS.white, 0.7),
              opacity: 1,
            },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start" sx={{ marginLeft: 1 }}>
              <SearchIcon sx={{ 
                color: COLORS.primary, 
                fontSize: { xs: '1.25rem', md: '1.5rem' } 
              }} />
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
};

// Main Component
export default function HeroSection({ onSearch }: HeroSectionProps) {
  return (
    <Box
      sx={{
        height: LAYOUT.container.height,
        background: COLORS.black,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Background Layers */}
      <StarField />
      
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 5,
          overflow: 'hidden',
        }}
      >
        <StarWarsCrawl />
      </Box>

      {/* Main Content */}
      <Container 
        maxWidth="lg" 
        sx={{ 
          position: 'relative',
          zIndex: 10,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingTop: LAYOUT.container.paddingTop,
        }}
      >
        <Box
          sx={{
            textAlign: 'center',
            flex: '0 0 auto',
            position: 'relative',
          }}
        >
          <Typography
            variant="h1"
            sx={{
              ...TYPOGRAPHY.title,
              marginBottom: LAYOUT.margins.small,
            }}
          >
            STAR WARS
          </Typography>
          
          <Typography
            variant="h6"
            sx={{
              ...TYPOGRAPHY.subtitle,
              marginBottom: LAYOUT.margins.medium,
              textTransform: 'uppercase',
            }}
          >
            EXPLORE THE UNIVERSE
          </Typography>
          
          <SearchInput onSearch={onSearch} />
        </Box>
      </Container>
    </Box>
  );
}