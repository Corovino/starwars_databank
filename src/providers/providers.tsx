// src/app/providers.tsx
'use client';

import { ThemeProvider } from '@mui/material/styles';
import starWarsTheme from '@/app/theme/theme';

interface ProvidersProps {
  readonly children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider theme={starWarsTheme}>
      {children}
    </ThemeProvider>
  );
}