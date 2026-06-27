import { Link } from 'react-router-dom'
import {
  Box, Container, Typography, Grid, Card,
  CardContent, Chip, Button,
} from '@mui/material'
import {
  CheckCircle,
  FitnessCenter,
  DirectionsRun,
  SportsSoccer,
  SportsBasketball,
  SportsVolleyball,
  Pool,
} from '@mui/icons-material'

// ─── Data ────────────────────────────────────────────────────────────────────
const SERVICES = [
  'Asesoría deportiva personalizada',
  'Envíos a todo Colombia',
  'Uniformes corporativos y de equipos',
  'Garantía y cambios sin costo',
  'Precios de mayorista disponibles',
  'Talla y ajuste profesional',
]

const PRODUCTS = [
  {
    icon: <DirectionsRun sx={{ fontSize: 40 }} />,
    name: 'Running & Trail',
    desc: 'Zapatillas, ropa técnica y accesorios para corredores de todos los niveles.',
  },
  {
    icon: <FitnessCenter sx={{ fontSize: 40 }} />,
    name: 'Gym & Fitness',
    desc: 'Equipos de entrenamiento, pesas, bandas y suplementación deportiva.',
  },
  {
    icon: <SportsSoccer sx={{ fontSize: 40 }} />,
    name: 'Fútbol',
    desc: 'Balones, guayos, uniformes y protecciones para el deporte rey.',
  },
  {
    icon: <SportsBasketball sx={{ fontSize: 40 }} />,
    name: 'Baloncesto',
    desc: 'Balones, zapatillas de cancha y ropa técnica para el juego elevado.',
  },
  {
    icon: <SportsVolleyball sx={{ fontSize: 40 }} />,
    name: 'Voleibol',
    desc: 'Balones de competición, rodilleras y redes para interiores y playa.',
  },
  {
    icon: <Pool sx={{ fontSize: 40 }} />,
    name: 'Natación',
    desc: 'Gafas, gorros, trajes de baño y accesorios de alto rendimiento.',
  },
]

const BRANDS = ['Nike', 'Adidas', 'Under Armour', 'Speedo', 'Puma', 'New Balance', 'Rogue', 'Mikasa']

// ─── Component ───────────────────────────────────────────────────────────────
export default function SobreNosotros() {
  return (
    <Box>

      {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
      <Box
        sx={{
          pt: 10, pb: 12,
          background: 'linear-gradient(135deg, #0D1B2A 0%, #1a3050 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Accent shape */}
        <Box
          sx={{
            position: 'absolute', bottom: 0, right: 0,
            width: '40%', height: '100%',
            bgcolor: 'secondary.main', opacity: 0.05,
            clipPath: 'polygon(40% 0, 100% 0, 100% 100%, 0% 100%)',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Chip
            label="NUESTRA HISTORIA"
            sx={{ bgcolor: 'rgba(255,107,26,0.2)', color: 'secondary.main', mb: 3, fontWeight: 700 }}
          />
          <Typography
            variant="h1"
            sx={{ color: '#fff', fontSize: { xs: '2.5rem', md: '4rem' }, mb: 3 }}
          >
            Nacimos del deporte,
            <br />
            <Box component="span" sx={{ color: 'secondary.main' }}>
              vivimos el deporte
            </Box>
          </Typography>
          <Typography
            sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', maxWidth: 600, lineHeight: 1.8 }}
          >
            Desde 2013, SportZone ha sido el punto de encuentro para atletas
            colombianos que exigen lo mejor. Comenzamos como una pequeña tienda
            en Medellín y hoy servimos a deportistas en todo el país.
          </Typography>
        </Container>
      </Box>

      {/* ── MISIÓN / VISIÓN ───────────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                p: 5, height: '100%',
                borderLeft: '4px solid',
                borderColor: 'secondary.main',
                bgcolor: 'background.paper',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
              }}
            >
              <Typography variant="overline" color="secondary" sx={{ fontWeight: 700 }}>
                Misión
              </Typography>
              <Typography variant="h4" sx={{ my: 2 }}>Equipar a cada atleta</Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.85 }}>
                Proveemos artículos deportivos de alta calidad con asesoría experta y
                precios accesibles, contribuyendo al desarrollo deportivo de Colombia
                y al bienestar de cada persona que practica un deporte, desde el
                amateur hasta el élite.
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              sx={{
                p: 5, height: '100%',
                bgcolor: 'primary.main',
                boxShadow: '0 4px 24px rgba(0,0,0,0.12)',
              }}
            >
              <Typography variant="overline" sx={{ color: 'secondary.main', fontWeight: 700 }}>
                Visión
              </Typography>
              <Typography variant="h4" sx={{ my: 2, color: '#fff' }}>
                Líderes en el deporte colombiano
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.85 }}>
                Para 2030, ser la plataforma deportiva más confiable de Colombia,
                reconocida por democratizar el acceso a equipos de alto rendimiento
                y por el impacto positivo en la cultura deportiva nacional.
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* ── SERVICIOS ──────────────────────────────────────────────────── */}
        <Box sx={{ mt: 12 }}>
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Chip
              label="LO QUE OFRECEMOS"
              sx={{ mb: 2, fontWeight: 700, bgcolor: 'rgba(255,107,26,0.1)', color: 'secondary.main' }}
            />
            <Typography variant="h2">Nuestros Servicios</Typography>
          </Box>

          <Grid container spacing={3}>
            {SERVICES.map((s) => (
              <Grid item xs={12} sm={6} md={4} key={s}>
                <Box
                  sx={{
                    display: 'flex', alignItems: 'center', gap: 2,
                    p: 2.5,
                    bgcolor: 'background.paper',
                    borderRadius: 1,
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                    transition: 'border-color 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      borderColor: 'secondary.main',
                      boxShadow: '0 4px 20px rgba(255,107,26,0.12)',
                    },
                  }}
                >
                  <CheckCircle color="secondary" />
                  <Typography fontWeight={600}>{s}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* ── PRODUCTS / CATEGORIES ────────────────────────────────────────── */}
      <Box sx={{ bgcolor: 'primary.main', py: 12 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Chip
              label="CATÁLOGO"
              sx={{ mb: 2, fontWeight: 700, bgcolor: 'rgba(255,107,26,0.2)', color: 'secondary.main' }}
            />
            <Typography variant="h2" sx={{ color: '#fff' }}>
              Nuestras Categorías
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {PRODUCTS.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p.name}>
                <Card
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    height: '100%',
                    transition: 'transform 0.2s, border-color 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      borderColor: 'secondary.main',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ color: 'secondary.main', mb: 2 }}>{p.icon}</Box>
                    <Typography variant="h5" sx={{ mb: 1.5, color: '#fff' }}>{p.name}</Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
                      {p.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── BRANDS ───────────────────────────────────────────────────────── */}
      <Box sx={{ py: 8, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{
              display: 'block', textAlign: 'center',
              color: 'text.secondary', mb: 4, letterSpacing: '3px',
            }}
          >
            Marcas que manejamos
          </Typography>
          <Box
            sx={{
              display: 'flex', flexWrap: 'wrap',
              justifyContent: 'center', gap: 2,
            }}
          >
            {BRANDS.map((b) => (
              <Chip
                key={b}
                label={b}
                sx={{
                  fontWeight: 700, fontSize: '0.95rem',
                  px: 1, py: 2.5,
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              />
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <Box
        sx={{
          py: 10,
          background: 'linear-gradient(90deg, #0D1B2A, #1a3050)',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ color: '#fff', mb: 2 }}>
            ¿Necesitas un uniforme o equipo completo?
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.65)', mb: 4 }}>
            Atendemos equipos, colegios, empresas y atletas individuales.
          </Typography>
          <Button
            component={Link}
            to="/contactenos"
            variant="contained"
            color="secondary"
            size="large"
            sx={{ fontSize: '1rem' }}
          >
            Solicitar cotización
          </Button>
        </Container>
      </Box>

    </Box>
  )
}
