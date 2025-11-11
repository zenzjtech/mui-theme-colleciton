import React, { useState, useMemo } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import {
  CssBaseline,
  Button,
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Alert,
} from '@mui/material';
import {
  dracula,
  solarizedDark,
  solarizedLight,
  nord,
  monokai,
  githubDark,
} from 'mui-theme-presets';

function App() {
  const [themeName, setThemeName] = useState('dracula');

  const themes = {
    dracula,
    solarizedDark,
    solarizedLight,
    nord,
    monokai,
    githubDark,
  };

  const theme = useMemo(() => createTheme(themes[themeName]), [themeName]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ p: 4, minHeight: '100vh', bgcolor: 'background.default' }}>
        <Typography variant="h3" gutterBottom color="text.primary">
          MUI Theme Presets Demo
        </Typography>
        
        <Typography variant="body1" paragraph color="text.secondary">
          Choose a theme to see how it looks:
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 4 }}>
          <Button
            variant={themeName === 'dracula' ? 'contained' : 'outlined'}
            onClick={() => setThemeName('dracula')}
          >
            Dracula
          </Button>
          <Button
            variant={themeName === 'solarizedDark' ? 'contained' : 'outlined'}
            onClick={() => setThemeName('solarizedDark')}
          >
            Solarized Dark
          </Button>
          <Button
            variant={themeName === 'solarizedLight' ? 'contained' : 'outlined'}
            onClick={() => setThemeName('solarizedLight')}
          >
            Solarized Light
          </Button>
          <Button
            variant={themeName === 'nord' ? 'contained' : 'outlined'}
            onClick={() => setThemeName('nord')}
          >
            Nord
          </Button>
          <Button
            variant={themeName === 'monokai' ? 'contained' : 'outlined'}
            onClick={() => setThemeName('monokai')}
          >
            Monokai
          </Button>
          <Button
            variant={themeName === 'githubDark' ? 'contained' : 'outlined'}
            onClick={() => setThemeName('githubDark')}
          >
            GitHub Dark
          </Button>
        </Stack>

        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Card Component
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This is an example card using the selected theme. Notice how the
              colors adapt to match the theme preset.
            </Typography>
          </CardContent>
        </Card>

        <Alert severity="success" sx={{ mb: 2 }}>
          Success Alert - Everything looks great!
        </Alert>

        <Alert severity="error" sx={{ mb: 2 }}>
          Error Alert - Something went wrong!
        </Alert>

        <Alert severity="warning" sx={{ mb: 2 }}>
          Warning Alert - Please be careful!
        </Alert>

        <Alert severity="info">
          Info Alert - Just so you know!
        </Alert>
      </Box>
    </ThemeProvider>
  );
}

export default App;
