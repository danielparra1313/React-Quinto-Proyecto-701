import { useState } from 'react'
import {
  Box, Container, Typography, Grid, TextField,
  Button, Chip, Divider,
} from '@mui/material'
import {
  Email, Phone, WhatsApp, LocationOn,
  AccessTime, CheckCircle,
} from '@mui/icons-material'

// ─── Data ────────────────────────────────────────────────────────────────────
const CONTACT_INFO = [
  {
    icon: <Email sx={{ fontSize: 26 }} />,
    label: 'Email',
    value: 'hola@sportzone.com.co',
    sub: 'Respondemos en menos de 2 horas',
  },
  {
    icon: <Phone sx={{ fontSize: 26 }} />,
    label: 'Teléfono',
    value: '+57 (4) 444 0000',
    sub: 'Lun – Sáb  8 am – 7 pm',
  },
  {
    icon: <WhatsApp sx={{ fontSize: 26 }} />,
    label: 'WhatsApp',
    value: '+57 300 000 0000',
    sub: 'Atención inmediata en horario hábil',
  },
  {
    icon: <LocationOn sx={{ fontSize: 26 }} />,
    label: 'Dirección',
    value: 'Calle 10 #43E-31, El Poblado',
    sub: 'Medellín, Antioquia – Colombia',
  },
]

const HOURS = [
  ['Lunes – Viernes', '8:00 am – 7:00 pm'],
  ['Sábado',          '9:00 am – 5:00 pm'],
  ['Domingo',         'Cerrado'],
]

// ─── Validation ──────────────────────────────────────────────────────────────
function validate(form) {
  const errors = {}
  if (!form.nombre.trim())
    errors.nombre = 'El nombre es requerido'
  if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
    errors.email = 'Ingresa un correo electrónico válido'
  if (!form.telefono.trim())
    errors.telefono = 'El teléfono es requerido'
  if (!form.mensaje.trim())
    errors.mensaje = 'El mensaje es requerido'
  return errors
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function Contactenos() {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    whatsapp: '',
    mensaje: '',
  })
  const [errors, setErrors]   = useState({})
  const [sent, setSent]       = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    // Clear error on type
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleSubmit = () => {
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setLoading(true)
    // Simulate network delay
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 800)
  }

  const handleReset = () => {
    setSent(false)
    setForm({ nombre: '', email: '', telefono: '', whatsapp: '', mensaje: '' })
    setErrors({})
  }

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
            label="CONTÁCTENOS"
            sx={{ bgcolor: 'rgba(255,107,26,0.2)', color: 'secondary.main', mb: 3, fontWeight: 700 }}
          />
          <Typography
            variant="h1"
            sx={{ color: '#fff', fontSize: { xs: '2.5rem', md: '4rem' }, mb: 3 }}
          >
            Hablemos de
            <Box component="span" sx={{ color: 'secondary.main' }}> tu deporte</Box>
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.7 }}>
            Nuestros asesores deportivos están listos para ayudarte a
            elegir el mejor equipo para tu disciplina.
          </Typography>
        </Container>
      </Box>

      {/* ── CONTENT ──────────────────────────────────────────────────────── */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={6}>

          {/* ── LEFT: contact info ───────────────────────────────────────── */}
          <Grid item xs={12} md={5}>
            <Typography variant="h4" sx={{ mb: 4 }}>
              Información de contacto
            </Typography>

            {CONTACT_INFO.map((c) => (
              <Box
                key={c.label}
                sx={{
                  display: 'flex', gap: 3, mb: 3,
                  p: 3,
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                  transition: 'border-color 0.2s',
                  '&:hover': { borderColor: 'secondary.main' },
                }}
              >
                <Box sx={{ color: 'secondary.main', flexShrink: 0, mt: 0.25 }}>
                  {c.icon}
                </Box>
                <Box>
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 700, letterSpacing: '1px', color: 'text.secondary' }}
                  >
                    {c.label.toUpperCase()}
                  </Typography>
                  <Typography fontWeight={700} sx={{ mt: 0.25, mb: 0.25 }}>
                    {c.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {c.sub}
                  </Typography>
                </Box>
              </Box>
            ))}

            {/* Hours */}
            <Box
              sx={{
                p: 3, mt: 1,
                bgcolor: 'primary.main',
                borderRadius: 1,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <AccessTime sx={{ color: 'secondary.main', fontSize: 20 }} />
                <Typography fontWeight={700} sx={{ color: '#fff' }}>
                  Horarios de atención
                </Typography>
              </Box>
              {HOURS.map(([day, hours]) => (
                <Box
                  key={day}
                  sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}
                >
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.65)' }}>
                    {day}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'secondary.main', fontWeight: 700 }}
                  >
                    {hours}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* ── RIGHT: form ──────────────────────────────────────────────── */}
          <Grid item xs={12} md={7}>
            {sent ? (
              /* ── SUCCESS STATE ─────────────────────────────────────────── */
              <Box
                sx={{
                  textAlign: 'center', py: 10, px: 4,
                  bgcolor: 'background.paper',
                  border: '2px solid',
                  borderColor: 'secondary.main',
                  borderRadius: 2,
                }}
              >
                <CheckCircle sx={{ fontSize: 80, color: 'secondary.main', mb: 3 }} />
                <Typography variant="h4" sx={{ mb: 2 }}>¡Mensaje enviado!</Typography>
                <Typography
                  color="text.secondary"
                  sx={{ mb: 5, maxWidth: 400, mx: 'auto', lineHeight: 1.7 }}
                >
                  Gracias por contactarnos,{' '}
                  <strong>{form.nombre.split(' ')[0]}</strong>.
                  Un asesor se comunicará contigo en menos de 2 horas hábiles.
                </Typography>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  onClick={handleReset}
                >
                  Enviar otro mensaje
                </Button>
              </Box>
            ) : (
              /* ── FORM ────────────────────────────────────────────────── */
              <Box
                sx={{
                  p: { xs: 3, md: 5 },
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                }}
              >
                <Typography variant="h4" sx={{ mb: 1 }}>
                  Envíanos un mensaje
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 4 }}>
                  Cuéntanos qué deporte practicas y qué necesitas.
                  Los campos marcados con <strong>*</strong> son obligatorios.
                </Typography>

                <Grid container spacing={3}>

                  {/* Nombre */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Nombre completo *"
                      placeholder="Ej. Juan Pérez"
                      value={form.nombre}
                      onChange={handleChange('nombre')}
                      error={!!errors.nombre}
                      helperText={errors.nombre}
                    />
                  </Grid>

                  {/* Email */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Correo electrónico *"
                      type="email"
                      placeholder="correo@ejemplo.com"
                      value={form.email}
                      onChange={handleChange('email')}
                      error={!!errors.email}
                      helperText={errors.email}
                      InputProps={{
                        startAdornment: (
                          <Email sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                        ),
                      }}
                    />
                  </Grid>

                  {/* Teléfono */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Teléfono *"
                      placeholder="+57 300 000 0000"
                      value={form.telefono}
                      onChange={handleChange('telefono')}
                      error={!!errors.telefono}
                      helperText={errors.telefono}
                      InputProps={{
                        startAdornment: (
                          <Phone sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                        ),
                      }}
                    />
                  </Grid>

                  {/* WhatsApp */}
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="WhatsApp (opcional)"
                      placeholder="+57 300 000 0000"
                      value={form.whatsapp}
                      onChange={handleChange('whatsapp')}
                      InputProps={{
                        startAdornment: (
                          <WhatsApp sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                        ),
                      }}
                    />
                  </Grid>

                  {/* Mensaje */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={4}
                      label="Mensaje *"
                      placeholder="¿Qué deporte practicas? ¿Qué artículos o servicios estás buscando?"
                      value={form.mensaje}
                      onChange={handleChange('mensaje')}
                      error={!!errors.mensaje}
                      helperText={errors.mensaje}
                    />
                  </Grid>

                  {/* Submit */}
                  <Grid item xs={12}>
                    <Divider sx={{ mb: 3 }} />
                    <Button
                      variant="contained"
                      color="secondary"
                      size="large"
                      fullWidth
                      onClick={handleSubmit}
                      disabled={loading}
                      sx={{ py: 1.8, fontSize: '1rem' }}
                    >
                      {loading ? 'Enviando...' : 'Enviar Mensaje'}
                    </Button>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: 'block', textAlign: 'center', mt: 2 }}
                    >
                      Al enviar, aceptas nuestra política de privacidad.
                      No enviamos spam.
                    </Typography>
                  </Grid>

                </Grid>
              </Box>
            )}
          </Grid>
        </Grid>
      </Container>

    </Box>
  )
}
