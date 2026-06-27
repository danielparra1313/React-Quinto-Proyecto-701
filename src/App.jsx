import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import {
  ThemeProvider, createTheme, CssBaseline,
  AppBar, Toolbar, Box, Typography, Button,
  Container, Divider, IconButton, Drawer,
  List, ListItem, ListItemButton, ListItemText,
  Fab,
} from '@mui/material'
import {
  FitnessCenter, Menu as MenuIcon, Close, ArrowUpward,
  Email, WhatsApp, LocationOn,
} from '@mui/icons-material'

import Index from './index.jsx'
import SobreNosotros from './sobreNosotros.jsx'
import Clientes from './clientes.jsx'
import Contactenos from './contactenos.jsx'

// ─── Theme ───────────────────────────────────────────────────────────────────
const theme = createTheme({
  palette: {
    mode: 'light',
    primary:    { main: '#0D1B2A', contrastText: '#fff' },
    secondary:  { main: '#FF6B1A', contrastText: '#fff' },
    background: { default: '#F7F8FA', paper: '#ffffff' },
    text:       { primary: '#0D1B2A', secondary: '#5A6470' },
  },
  typography: {
    fontFamily: "'Roboto Condensed', Roboto, Arial, sans-serif",
    h1: { fontWeight: 900, letterSpacing: '-2px', lineHeight: 1 },
    h2: { fontWeight: 800, letterSpacing: '-1px' },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiButton: {
      styleOverrides: { root: { borderRadius: 2, padding: '12px 28px' } },
    },
    MuiCard: {
      styleOverrides: { root: { borderRadius: 4 } },
    },
    MuiTextField: {
      defaultProps: { variant: 'outlined' },
    },
  },
})

// ─── Nav links ───────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'Inicio',        to: '/'              },
  { label: 'Sobre Nosotros', to: '/sobre-nosotros' },
  { label: 'Clientes',      to: '/clientes'       },
  { label: 'Contáctenos',   to: '/contactenos'    },
]

// ─── NavBar ──────────────────────────────────────────────────────────────────
function NavBar() {
  const location = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: 'primary.main',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, md: 4 } }}>
          {/* Logo */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex', alignItems: 'center', gap: 1,
              textDecoration: 'none', flexGrow: 1,
            }}
          >
            <Box
              sx={{
                width: 36, height: 36, bgcolor: 'secondary.main',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
              }}
            >
              <FitnessCenter sx={{ color: '#fff', fontSize: 20 }} />
            </Box>
            <Typography
              variant="h6"
              sx={{ color: '#fff', letterSpacing: '2px', fontWeight: 900 }}
            >
              SPORT
              <Box component="span" sx={{ color: 'secondary.main' }}>ZONE</Box>
            </Typography>
          </Box>

          {/* Desktop links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {NAV_LINKS.map(({ label, to }) => {
              const active = location.pathname === to
              return (
                <Button
                  key={to}
                  component={Link}
                  to={to}
                  sx={{
                    color: active ? 'secondary.main' : '#fff',
                    borderBottom: '2px solid',
                    borderColor: active ? 'secondary.main' : 'transparent',
                    borderRadius: 0,
                    px: 2, pb: 0.5,
                    '&:hover': { color: 'secondary.main', bgcolor: 'transparent' },
                    transition: 'all 0.2s',
                  }}
                >
                  {label}
                </Button>
              )
            })}
          </Box>

          {/* Mobile hamburger */}
          <IconButton
            sx={{ display: { xs: 'flex', md: 'none' }, color: '#fff' }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 260, bgcolor: 'primary.main' } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 2 }}>
          <IconButton sx={{ color: '#fff' }} onClick={() => setDrawerOpen(false)}>
            <Close />
          </IconButton>
        </Box>
        <List>
          {NAV_LINKS.map(({ label, to }) => (
            <ListItem key={to} disablePadding>
              <ListItemButton
                component={Link}
                to={to}
                onClick={() => setDrawerOpen(false)}
                sx={{
                  py: 2,
                  color: location.pathname === to ? 'secondary.main' : '#fff',
                  '&:hover': { bgcolor: 'rgba(255,255,255,0.06)' },
                }}
              >
                <ListItemText
                  primary={label}
                  primaryTypographyProps={{ fontWeight: 700, fontSize: '1.1rem' }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  )
}

// ─── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <Box sx={{ bgcolor: 'primary.main', color: '#fff', pt: 8, pb: 4, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2fr 1fr 1fr 1.5fr' },
            gap: 5,
            mb: 6,
          }}
        >
          {/* Brand */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Box
                sx={{
                  width: 32, height: 32, bgcolor: 'secondary.main',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  clipPath: 'polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)',
                }}
              >
                <FitnessCenter sx={{ color: '#fff', fontSize: 18 }} />
              </Box>
              <Typography variant="h6" sx={{ color: '#fff', fontWeight: 900, letterSpacing: '2px' }}>
                SPORT<Box component="span" sx={{ color: 'secondary.main' }}>ZONE</Box>
              </Typography>
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>
              Tu tienda deportiva de confianza en Colombia.
              Equipando atletas desde 2013.
            </Typography>
          </Box>

          {/* Pages */}
          <Box>
            <Typography variant="overline" sx={{ color: 'secondary.main', fontWeight: 700 }}>
              Páginas
            </Typography>
            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
              {NAV_LINKS.map(({ label, to }) => (
                <Typography
                  key={to}
                  component={Link}
                  to={to}
                  sx={{
                    color: 'rgba(255,255,255,0.55)',
                    textDecoration: 'none',
                    '&:hover': { color: 'secondary.main' },
                    transition: 'color 0.2s',
                  }}
                >
                  {label}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Sports */}
          <Box>
            <Typography variant="overline" sx={{ color: 'secondary.main', fontWeight: 700 }}>
              Deportes
            </Typography>
            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
              {['Running', 'Fútbol', 'Gym & Fitness', 'Natación', 'Baloncesto', 'Voleibol'].map(s => (
                <Typography key={s} sx={{ color: 'rgba(255,255,255,0.55)' }}>{s}</Typography>
              ))}
            </Box>
          </Box>

          {/* Contact */}
          <Box>
            <Typography variant="overline" sx={{ color: 'secondary.main', fontWeight: 700 }}>
              Contacto
            </Typography>
            <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {[
                { icon: <Email sx={{ fontSize: 16 }} />, text: 'hola@sportzone.com.co' },
                { icon: <WhatsApp sx={{ fontSize: 16 }} />, text: '+57 300 000 0000' },
                { icon: <LocationOn sx={{ fontSize: 16 }} />, text: 'Medellín, Colombia' },
              ].map(({ icon, text }) => (
                <Box key={text} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ color: 'secondary.main' }}>{icon}</Box>
                  <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem' }}>
                    {text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 4 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem' }}>
            © 2026 SportZone. Todos los derechos reservados.
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem' }}>
            Medellín, Colombia 🇨🇴
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

// ─── Layout wrapper ───────────────────────────────────────────────────────────
function Layout() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <NavBar />
      {/* Offset for fixed AppBar */}
      <Box sx={{ mt: '64px', flex: 1 }}>
        <Routes>
          <Route path="/"               element={<Index />}         />
          <Route path="/sobre-nosotros" element={<SobreNosotros />} />
          <Route path="/clientes"       element={<Clientes />}      />
          <Route path="/contactenos"    element={<Contactenos />}   />
        </Routes>
      </Box>
      <Footer />

      {/* Scroll-to-top FAB */}
      <Fab
        size="medium"
        color="secondary"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 999 }}
      >
        <ArrowUpward />
      </Fab>
    </Box>
  )
}

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </ThemeProvider>
  )
}
