import { Link } from 'react-router-dom'
import {
  Box, Container, Typography, Grid, Card,
  CardContent, Avatar, Chip, Divider, Rating, Button,
} from '@mui/material'

// ─── Data ────────────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: 'Valentina Restrepo',
    city: 'Medellín',
    sport: 'Maratonista',
    initials: 'VR',
    rating: 5,
    product: 'Nike Pegasus 41',
    comment:
      'Encontré las zapatillas perfectas para mi primera maratón. El asesor me explicó las diferencias entre modelos y di PR en Bogotá. ¡Increíble servicio y atención!',
  },
  {
    name: 'Camilo Herrera',
    city: 'Cali',
    sport: 'Entrenador de fútbol',
    initials: 'CH',
    rating: 5,
    product: 'Kit completo Adidas',
    comment:
      'Uniformé a todo mi equipo juvenil con SportZone. Precios justos, calidad excelente y entrega en menos de 3 días. Los chicos están felices con el resultado.',
  },
  {
    name: 'María Fernanda Ospina',
    city: 'Bogotá',
    sport: 'CrossFit',
    initials: 'MO',
    rating: 5,
    product: 'Equipos Rogue & Nike',
    comment:
      'Compro todos mis implementos aquí desde hace 4 años. La variedad en equipos de gym es brutal y siempre tienen lo que busco, incluso marcas difíciles de conseguir.',
  },
  {
    name: 'Diego Salazar',
    city: 'Barranquilla',
    sport: 'Nadador competitivo',
    initials: 'DS',
    rating: 5,
    product: 'Speedo Fastskin',
    comment:
      'Conseguí mis gafas Speedo Fastskin aquí cuando ninguna otra tienda las tenía. Me las despacharon el mismo día y llegaron perfectas. Recomendado al 100%.',
  },
  {
    name: 'Luisa Cardona',
    city: 'Pereira',
    sport: 'Voleibolista',
    initials: 'LC',
    rating: 5,
    product: 'Mikasa MVA200',
    comment:
      'SportZone nos asesoró para comprar redes y balones para nuestro colegio. Proceso fácil, factura electrónica y excelente atención postventa en todo momento.',
  },
  {
    name: 'Andrés Muñoz',
    city: 'Manizales',
    sport: 'Basketbolista',
    initials: 'AM',
    rating: 4,
    product: 'Nike LeBron 22',
    comment:
      'Buena selección de zapatillas de cancha. El envío tardó un día más de lo esperado pero la calidad del producto superó mis expectativas. Volveré a comprar.',
  },
]

const AVATAR_COLORS = [
  '#0D1B2A', '#FF6B1A', '#1a3050',
  '#b85100', '#0a2240', '#d45c00',
]

const SUMMARY_STATS = [
  { emoji: '🥇', label: '5K+ Clientes' },
  { emoji: '⭐', label: '4.9 Calificación' },
  { emoji: '🚀', label: 'Envío express' },
  { emoji: '🔄', label: '30 días devolución' },
]

// ─── Component ───────────────────────────────────────────────────────────────
export default function Clientes() {
  return (
    <Box>

      {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
      <Box
        sx={{
          pt: 10, pb: 12,
          background: 'linear-gradient(135deg, #0D1B2A 0%, #1a3050 100%)',
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Chip
            label="TESTIMONIOS"
            sx={{ bgcolor: 'rgba(255,107,26,0.2)', color: 'secondary.main', mb: 3, fontWeight: 700 }}
          />
          <Typography
            variant="h1"
            sx={{ color: '#fff', fontSize: { xs: '2.5rem', md: '4rem' }, mb: 3 }}
          >
            Ellos ya cambiaron
            <Box component="span" sx={{ color: 'secondary.main' }}> su juego</Box>
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Más de 5,000 deportistas colombianos confían en SportZone.
            Esto es lo que nos dicen.
          </Typography>
        </Container>
      </Box>

      {/* ── RATING BANNER ────────────────────────────────────────────────── */}
      <Box sx={{ bgcolor: 'secondary.main', py: 3 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              flexWrap: 'wrap',
            }}
          >
            <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '2rem', lineHeight: 1 }}>
              4.9 / 5
            </Typography>
            <Rating value={5} readOnly sx={{ color: '#fff', fontSize: '1.8rem' }} />
            <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>
              Basado en +5,000 reseñas verificadas
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* ── TESTIMONIAL CARDS ────────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={3}>
          {TESTIMONIALS.map((t, i) => (
            <Grid item xs={12} sm={6} md={4} key={t.name}>
              <Card
                sx={{
                  height: '100%',
                  border: '1px solid',
                  borderColor: i === 0 ? 'secondary.main' : 'divider',
                  boxShadow: i === 0
                    ? '0 8px 32px rgba(255,107,26,0.15)'
                    : '0 2px 12px rgba(0,0,0,0.05)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  {/* Opening quote */}
                  <Typography
                    sx={{
                      fontSize: '3.5rem', lineHeight: 0.7,
                      color: 'secondary.main', fontWeight: 900, mb: 2,
                    }}
                  >
                    "
                  </Typography>

                  {/* Comment */}
                  <Typography
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.75,
                      mb: 3,
                      fontStyle: 'italic',
                    }}
                  >
                    {t.comment}
                  </Typography>

                  {/* Product badge */}
                  <Chip
                    label={`Compró: ${t.product}`}
                    size="small"
                    sx={{
                      mb: 3,
                      bgcolor: 'rgba(255,107,26,0.08)',
                      color: 'secondary.main',
                      fontWeight: 600,
                    }}
                  />

                  <Divider sx={{ mb: 3 }} />

                  {/* Author row */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: AVATAR_COLORS[i % AVATAR_COLORS.length],
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        width: 44, height: 44,
                      }}
                    >
                      {t.initials}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700} sx={{ lineHeight: 1.2 }}>
                        {t.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {t.sport} · {t.city}
                      </Typography>
                    </Box>
                    <Rating
                      value={t.rating}
                      readOnly
                      size="small"
                      sx={{ color: 'secondary.main' }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* ── SUMMARY BLOCK ────────────────────────────────────────────── */}
        <Box
          sx={{
            mt: 10, p: { xs: 5, md: 8 },
            background: 'linear-gradient(135deg, #0D1B2A, #1a3050)',
            borderRadius: 2,
            textAlign: 'center',
          }}
        >
          <Typography variant="h3" sx={{ color: '#fff', mb: 2 }}>
            Únete a nuestra comunidad deportiva
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.65)', mb: 6, fontSize: '1.05rem' }}>
            Clientes en Medellín, Bogotá, Cali, Barranquilla y más de 50 ciudades colombianas.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: { xs: 4, md: 8 },
              flexWrap: 'wrap',
              mb: 6,
            }}
          >
            {SUMMARY_STATS.map(({ emoji, label }) => (
              <Box key={label} sx={{ textAlign: 'center' }}>
                <Typography sx={{ fontSize: '2.2rem' }}>{emoji}</Typography>
                <Typography sx={{ color: '#fff', fontWeight: 700, mt: 1 }}>{label}</Typography>
              </Box>
            ))}
          </Box>

          <Button
            component={Link}
            to="/contactenos"
            variant="contained"
            color="secondary"
            size="large"
            sx={{ fontSize: '1rem' }}
          >
            Contactar un asesor
          </Button>
        </Box>
      </Container>

    </Box>
  )
}
