import { Link } from 'react-router-dom'
import {
  Box, Container, Typography, Button, Grid,
  Paper, Chip,
} from '@mui/material'
import {
  FitnessCenter, EmojiEvents, Groups, Storefront,
  DirectionsRun, SportsSoccer, SportsBasketball,
  SportsVolleyball, Pool,
} from '@mui/icons-material'

// ─── Data ────────────────────────────────────────────────────────────────────
const STATS = [
  { value: '12+', label: 'Años de experiencia' },
  { value: '5K+', label: 'Clientes satisfechos' },
  { value: '300+', label: 'Marcas disponibles' },
  { value: '98%', label: 'Satisfacción garantizada' },
]

const FEATURES = [
  {
    icon: <EmojiEvents sx={{ fontSize: 48 }} />,
    title: 'Marcas Premium',
    desc: 'Nike, Adidas, Under Armour, Speedo, Rogue y más de 300 marcas líderes.',
  },
  {
    icon: <Groups sx={{ fontSize: 48 }} />,
    title: 'Asesoría Experta',
    desc: 'Nuestro equipo son deportistas activos que entienden tus necesidades reales.',
  },
  {
    icon: <Storefront sx={{ fontSize: 48 }} />,
    title: 'Stock Permanente',
    desc: 'Inventario real y actualizado para que siempre encuentres lo que buscas.',
  },
]

const CATEGORIES = [
  { icon: <DirectionsRun sx={{ fontSize: 36 }} />, name: 'Running' },
  { icon: <SportsSoccer sx={{ fontSize: 36 }} />, name: 'Fútbol' },
  { icon: <FitnessCenter sx={{ fontSize: 36 }} />, name: 'Gym' },
  { icon: <Pool sx={{ fontSize: 36 }} />, name: 'Natación' },
  { icon: <SportsBasketball sx={{ fontSize: 36 }} />, name: 'Basketball' },
  { icon: <SportsVolleyball sx={{ fontSize: 36 }} />, name: 'Voleibol' },
]

// ─── Component ───────────────────────────────────────────────────────────────
export default function Index() {
  return (
    <Box>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <Box
        sx={{
          minHeight: '92vh',
          background: 'linear-gradient(135deg, #0D1B2A 60%, #1a2d44 100%)',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Diagonal accent */}
        <Box
          sx={{
            position: 'absolute', top: 0, right: 0,
            width: '45%', height: '100%',
            bgcolor: 'secondary.main', opacity: 0.06,
            clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)',
          }}
        />
        {/* Speed lines */}
        {[...Array(5)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              width: `${120 + i * 40}px`, height: '2px',
              bgcolor: 'secondary.main',
              opacity: 0.15 + i * 0.04,
              right: `${8 + i * 6}%`,
              top: `${28 + i * 9}%`,
              transform: 'rotate(-25deg)',
            }}
          />
        ))}

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: 10 }}>
          <Grid container spacing={5} alignItems="center">

            {/* Left: headline + CTA */}
            <Grid item xs={12} md={7}>
              <Chip
                label="🏅 Tu tienda deportiva en Colombia"
                sx={{
                  bgcolor: 'rgba(255,107,26,0.15)',
                  color: 'secondary.main',
                  mb: 3, fontWeight: 700,
                }}
              />
              <Typography
                variant="h1"
                sx={{ color: '#fff', fontSize: { xs: '3rem', md: '5rem', lg: '6rem' }, mb: 1 }}
              >
                ELEVA TU
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  color: 'secondary.main',
                  fontSize: { xs: '3rem', md: '5rem', lg: '6rem' },
                  mb: 3,
                }}
              >
                RENDIMIENTO
              </Typography>
              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '1.15rem',
                  mb: 5,
                  maxWidth: 480,
                  lineHeight: 1.7,
                }}
              >
                Artículos deportivos de alta gama para atletas que se toman en
                serio su deporte. Desde corredores hasta equipos completos —
                tenemos todo lo que necesitas.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  to="/sobre-nosotros"
                  variant="contained"
                  color="secondary"
                  size="large"
                  sx={{ fontSize: '1rem' }}
                >
                  Ver Productos
                </Button>
                <Button
                  component={Link}
                  to="/contactenos"
                  variant="outlined"
                  size="large"
                  sx={{
                    color: '#fff',
                    borderColor: 'rgba(255,255,255,0.4)',
                    fontSize: '1rem',
                    '&:hover': {
                      borderColor: '#fff',
                      bgcolor: 'rgba(255,255,255,0.05)',
                    },
                  }}
                >
                  Contáctenos
                </Button>
              </Box>
            </Grid>

            {/* Right: stats */}
            <Grid item xs={12} md={5}>
              <Grid container spacing={2}>
                {STATS.map((s) => (
                  <Grid item xs={6} key={s.label}>
                    <Paper
                      sx={{
                        p: 3, textAlign: 'center',
                        bgcolor: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: '2.2rem',
                          fontWeight: 900,
                          color: 'secondary.main',
                          lineHeight: 1,
                        }}
                      >
                        {s.value}
                      </Typography>
                      <Typography
                        sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', mt: 0.5 }}
                      >
                        {s.label}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── CATEGORIES STRIP ─────────────────────────────────────────────── */}
      <Box sx={{ bgcolor: 'secondary.main', py: 2.5 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              gap: { xs: 3, md: 5 },
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            {CATEGORIES.map(({ icon, name }) => (
              <Box
                key={name}
                component={Link}
                to="/sobre-nosotros"
                sx={{
                  display: 'flex', alignItems: 'center', gap: 1,
                  color: '#fff', textDecoration: 'none',
                  opacity: 0.9,
                  '&:hover': { opacity: 1 },
                  transition: 'opacity 0.2s',
                }}
              >
                <Box sx={{ fontSize: 0 }}>{icon}</Box>
                <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '1px' }}>
                  {name.toUpperCase()}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── WHY US ───────────────────────────────────────────────────────── */}
      <Box sx={{ py: 12, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip
              label="¿POR QUÉ SPORTZONE?"
              sx={{
                mb: 2, fontWeight: 700,
                bgcolor: 'rgba(255,107,26,0.1)',
                color: 'secondary.main',
              }}
            />
            <Typography variant="h2">
              Más que una tienda,
              <Box component="span" sx={{ color: 'secondary.main' }}>
                {' '}tu aliado deportivo
              </Box>
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {FEATURES.map((f) => (
              <Grid item xs={12} md={4} key={f.title}>
                <Box
                  sx={{
                    textAlign: 'center', p: 5,
                    borderTop: '3px solid transparent',
                    transition: 'border-color 0.2s',
                    '&:hover': { borderColor: 'secondary.main' },
                  }}
                >
                  <Box sx={{ color: 'secondary.main', mb: 2 }}>{f.icon}</Box>
                  <Typography variant="h5" sx={{ mb: 1.5 }}>{f.title}</Typography>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{f.desc}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CTA STRIP ────────────────────────────────────────────────────── */}
      <Box
        sx={{
          py: 10,
          background: 'linear-gradient(90deg, #0D1B2A 0%, #1a3050 100%)',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ color: '#fff', mb: 2 }}>
            ¿Listo para llevar tu juego al siguiente nivel?
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.65)', mb: 4, fontSize: '1.05rem' }}>
            Habla con nuestros asesores deportivos y encuentra el equipo perfecto para ti.
          </Typography>
          <Button
            component={Link}
            to="/contactenos"
            variant="contained"
            color="secondary"
            size="large"
            sx={{ fontSize: '1rem' }}
          >
            Hablar con un asesor
          </Button>
        </Container>
      </Box>

    </Box>
  )
}
