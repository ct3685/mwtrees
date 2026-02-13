'use client';
import { Box, Container, Typography, Grid, Link as MuiLink, IconButton, Divider } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ParkIcon from '@mui/icons-material/Park';
import Link from 'next/link';

export default function Footer() {
  return (
    <Box sx={{ bgcolor: '#1B4332', color: 'white', pt: 6, pb: 3 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <ParkIcon sx={{ color: '#74C69D', fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>MW Trees</Typography>
            </Box>
            <Typography sx={{ opacity: 0.8, mb: 2, lineHeight: 1.8 }}>
              Arborist Professionals by Mid-Western Tree Experts. Trusted tree care serving
              Indianapolis and surrounding communities for over two decades.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Quick Links</Typography>
            {[
              { label: 'Home', href: '/' },
              { label: 'About Us', href: '/about' },
              { label: 'Services', href: '/services' },
              { label: 'Expert Advice', href: '/expert-advice' },
              { label: 'Contact Us', href: '/contact-us' },
            ].map((l) => (
              <MuiLink key={l.href} component={Link} href={l.href} sx={{ display: 'block', color: '#B7E4C7', mb: 1, textDecoration: 'none', '&:hover': { color: 'white' } }}>
                {l.label}
              </MuiLink>
            ))}
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>Contact Info</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <PhoneIcon sx={{ color: '#74C69D', fontSize: 20 }} />
              <MuiLink href="tel:317-578-0690" sx={{ color: 'white', textDecoration: 'none' }}>317-578-0690</MuiLink>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <EmailIcon sx={{ color: '#74C69D', fontSize: 20 }} />
              <MuiLink href="mailto:james@mwtrees.com" sx={{ color: 'white', textDecoration: 'none' }}>james@mwtrees.com</MuiLink>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationOnIcon sx={{ color: '#74C69D', fontSize: 20 }} />
              <Typography sx={{ opacity: 0.8 }}>Indianapolis, IN</Typography>
            </Box>
            <Typography sx={{ mt: 2, color: '#74C69D', fontWeight: 600 }}>Available 24/7</Typography>
          </Grid>
        </Grid>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)', my: 3 }} />
        <Typography align="center" sx={{ opacity: 0.6, fontSize: '0.85rem' }}>
          © 2025 Arborist Professionals by Mid-Western Tree Experts | All Rights Reserved | Proudly Serving Indiana
        </Typography>
      </Container>
    </Box>
  );
}
