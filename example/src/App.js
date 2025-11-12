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
  AppBar,
  Toolbar,
  Chip,
  Paper,
  Grid,
  Divider,
  Container,
  IconButton,
  TextField,
  Switch,
  FormControlLabel,
} from '@mui/material';
import {
  Brightness4 as Brightness4Icon,
  Brightness7 as Brightness7Icon,
} from '@mui/icons-material';
import {
  allThemes,
} from 'mui-theme-collection';

function App() {
  const [themeName, setThemeName] = useState('dracula');

  const themesById = Object.values(allThemes).reduce((acc, theme) => {
    acc[theme.id] = theme;
    return acc;
  }, {});

  const theme = useMemo(() => createTheme(themesById[themeName].theme), [themeName]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* App Bar */}
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            MUI Theme Collection Demo
          </Typography>
          <IconButton color="inherit" onClick={() => setThemeName(theme.palette.mode === 'dark' ? 'solarizedLight' : 'dracula')}>
            {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Theme Selector */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Choose a Theme
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Select a theme to see detailed color palettes, typography, and component variations.
          </Typography>
          
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {Object.keys(themesById).map((id) => (
              <Button
                key={id}
                variant={themeName === id ? 'contained' : 'outlined'}
                onClick={() => setThemeName(id)}
                sx={{ mb: 1 }}
              >
                {themesById[id].name}
              </Button>
            ))}
          </Stack>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Selected Theme Info */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Selected Theme: {themesById[themeName].name}
          </Typography>
          <Card>
            <CardContent>
              <Typography variant="body1" paragraph>
                {themesById[themeName].description}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                <Chip label={`Category: ${themesById[themeName].category}`} color="primary" />
                {themesById[themeName].tags.map((tag) => (
                  <Chip key={tag} label={tag} variant="outlined" size="small" />
                ))}
              </Stack>
              <Typography variant="subtitle2" gutterBottom>
                Reference URLs:
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {themesById[themeName].referenceUrls.map((url, index) => (
                  <Button
                    key={index}
                    variant="text"
                    size="small"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Reference {index + 1}
                  </Button>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Typography Showcase */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Typography Scale
          </Typography>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h1" gutterBottom>
              Heading 1
            </Typography>
            <Typography variant="h2" gutterBottom>
              Heading 2
            </Typography>
            <Typography variant="h3" gutterBottom>
              Heading 3
            </Typography>
            <Typography variant="h4" gutterBottom>
              Heading 4
            </Typography>
            <Typography variant="h5" gutterBottom>
              Heading 5
            </Typography>
            <Typography variant="h6" gutterBottom>
              Heading 6
            </Typography>
            <Typography variant="subtitle1" gutterBottom>
              Subtitle 1 - Regular weight subtitle text
            </Typography>
            <Typography variant="subtitle2" gutterBottom>
              Subtitle 2 - Medium weight subtitle text
            </Typography>
            <Typography variant="body1" gutterBottom>
              Body 1 - Regular body text for main content and paragraphs
            </Typography>
            <Typography variant="body2" gutterBottom>
              Body 2 - Smaller body text for secondary content
            </Typography>
            <Typography variant="button" display="block" gutterBottom>
              Button Text - Uppercase text for buttons
            </Typography>
            <Typography variant="caption" display="block" gutterBottom>
              Caption - Small text for captions and hints
            </Typography>
            <Typography variant="overline" display="block">
              Overline - Uppercase small text for labels
            </Typography>
          </Paper>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Color Palette */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Color Palette
          </Typography>
          <Grid container spacing={2}>
            {['primary', 'secondary', 'error', 'warning', 'info', 'success'].map((color) => (
              <Grid item xs={12} sm={6} md={4} key={color}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom textTransform="capitalize">
                      {color}
                    </Typography>
                    <Stack spacing={1}>
                      <Box
                        sx={{
                          bgcolor: `${color}.light`,
                          p: 2,
                          borderRadius: 1,
                          color: `${color}.contrastText`,
                        }}
                      >
                        Light
                      </Box>
                      <Box
                        sx={{
                          bgcolor: `${color}.main`,
                          p: 2,
                          borderRadius: 1,
                          color: `${color}.contrastText`,
                        }}
                      >
                        Main
                      </Box>
                      <Box
                        sx={{
                          bgcolor: `${color}.dark`,
                          p: 2,
                          borderRadius: 1,
                          color: `${color}.contrastText`,
                        }}
                      >
                        Dark
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Buttons & States */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Button Variants & States
          </Typography>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Contained Buttons
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Button variant="contained">Default</Button>
                  <Button variant="contained" color="primary">Primary</Button>
                  <Button variant="contained" color="secondary">Secondary</Button>
                  <Button variant="contained" color="error">Error</Button>
                  <Button variant="contained" color="warning">Warning</Button>
                  <Button variant="contained" color="info">Info</Button>
                  <Button variant="contained" color="success">Success</Button>
                  <Button variant="contained" disabled>Disabled</Button>
                </Stack>
              </Box>
              
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Outlined Buttons
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Button variant="outlined">Default</Button>
                  <Button variant="outlined" color="primary">Primary</Button>
                  <Button variant="outlined" color="secondary">Secondary</Button>
                  <Button variant="outlined" color="error">Error</Button>
                  <Button variant="outlined" disabled>Disabled</Button>
                </Stack>
              </Box>
              
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Text Buttons
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Button>Default</Button>
                  <Button color="primary">Primary</Button>
                  <Button color="secondary">Secondary</Button>
                  <Button color="error">Error</Button>
                  <Button disabled>Disabled</Button>
                </Stack>
              </Box>
            </Stack>
          </Paper>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Alerts */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Alert Components
          </Typography>
          <Stack spacing={2}>
            <Alert severity="success">
              <strong>Success!</strong> This is a success alert with refined colors.
            </Alert>
            <Alert severity="error">
              <strong>Error!</strong> This is an error alert with refined colors.
            </Alert>
            <Alert severity="warning">
              <strong>Warning!</strong> This is a warning alert with refined colors.
            </Alert>
            <Alert severity="info">
              <strong>Info!</strong> This is an info alert with refined colors.
            </Alert>
          </Stack>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Form Elements */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Form Elements
          </Typography>
          <Paper sx={{ p: 3 }}>
            <Stack spacing={3}>
              <TextField
                label="Text Field"
                placeholder="Enter some text"
                variant="outlined"
                fullWidth
              />
              <TextField
                label="Filled Text Field"
                placeholder="Enter some text"
                variant="filled"
                fullWidth
              />
              <TextField
                label="Standard Text Field"
                placeholder="Enter some text"
                variant="standard"
                fullWidth
              />
              <Box>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label="Switch Component"
                />
              </Box>
            </Stack>
          </Paper>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Chips & Tags */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Chips & Tags
          </Typography>
          <Paper sx={{ p: 3 }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Chip label="Default" />
              <Chip label="Primary" color="primary" />
              <Chip label="Secondary" color="secondary" />
              <Chip label="Success" color="success" />
              <Chip label="Error" color="error" />
              <Chip label="Warning" color="warning" />
              <Chip label="Info" color="info" />
              <Chip label="Clickable" color="primary" onClick={() => {}} />
              <Chip label="Deletable" color="secondary" onDelete={() => {}} />
            </Stack>
          </Paper>
        </Box>

        {/* Grey Scale */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            Grey Scale Palette
          </Typography>
          <Paper sx={{ p: 3 }}>
            <Grid container spacing={1}>
              {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                <Grid item xs={6} sm={4} md={2.4} key={shade}>
                  <Box
                    sx={{
                      bgcolor: `grey.${shade}`,
                      p: 2,
                      borderRadius: 1,
                      color: shade > 500 ? 'grey.50' : 'grey.900',
                      textAlign: 'center',
                      border: 1,
                      borderColor: 'divider',
                    }}
                  >
                    {shade}
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;
