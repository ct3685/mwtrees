'use client';
import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AnimatedSection from '@/components/AnimatedSection';
import ContactForm from '@/components/ContactForm';

const info = [
  { icon: <PhoneIcon />, label: 'Phone', value: '317-578-0690', href: 'tel:317-578-0690' },
  { icon: <EmailIcon />, label: 'Email', value: 'james@mwtrees.com', href: 'mailto:james@mwtrees.com' },
  { icon: <LocationOnIcon />, label: 'Service Area', value: 'Indianapolis, IN & surrounding communities' },
  { icon: <AccessTimeIcon />, label: 'Availability', value: 'Available 24/7 — Emergency Service' },
];

export default function ContactPage() {
  return (
    <>
      <Box sx={{ background: 'linear-gradient(135deg, #1B4332, #2D6A4F)', color: 'white', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 2 }}>Contact Us</Typography>
            <Typography sx={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: 600 }}>
              Ready for a free estimate? Reach out today — we&apos;re here to help.
            </Typography>
          </AnimatedSection>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 7 }}>
            <AnimatedSection>
              <Paper sx={{ p: 4 }}>
                <ContactForm />
              </Paper>
            </AnimatedSection>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <AnimatedSection delay={0.2}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {info.map((item, i) => (
                  <Paper key={i} sx={{ p: 3, display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                    <Box sx={{ color: '#2D6A4F', mt: 0.5 }}>{item.icon}</Box>
                    <Box>
                      <Typography variant="subtitle2" color="text.secondary">{item.label}</Typography>
                      {item.href ? (
                        <Typography component="a" href={item.href} sx={{ color: '#2D6A4F', textDecoration: 'none', fontWeight: 600, fontSize: '1.1rem' }}>
                          {item.value}
                        </Typography>
                      ) : (
                        <Typography sx={{ fontWeight: 500 }}>{item.value}</Typography>
                      )}
                    </Box>
                  </Paper>
                ))}
              </Box>
            </AnimatedSection>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
