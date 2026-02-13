'use client';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import LandscapeIcon from '@mui/icons-material/Landscape';
import NatureIcon from '@mui/icons-material/Nature';
import AnimatedSection from '@/components/AnimatedSection';

const services = [
  {
    icon: <DeleteForeverIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />,
    title: 'Tree Removal',
    desc: 'Safe and efficient removal of dead, diseased, or hazardous trees. Our certified arborists assess each situation to determine the safest approach, whether standard felling or sectional removal. We handle trees of all sizes, in tight spaces, near structures, and along power lines.',
  },
  {
    icon: <ContentCutIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />,
    title: 'Tree Trimming & Pruning',
    desc: 'Professional trimming and pruning to promote healthy growth, improve tree structure, and enhance your property\'s appearance. We use industry-standard techniques including crown thinning, raising, reduction, and deadwood removal to keep your trees in peak condition.',
  },
  {
    icon: <NatureIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />,
    title: 'Stump Grinding',
    desc: 'Complete stump removal using professional-grade grinding equipment. We grind stumps below ground level and can fill the area with topsoil and seed so your yard looks clean and uniform. No unsightly stumps, no tripping hazards.',
  },
  {
    icon: <PrecisionManufacturingIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />,
    title: 'Crane-Assisted Removal',
    desc: 'For large, dangerous, or hard-to-reach trees, our crane-assisted removal service provides unmatched safety and precision. State-of-the-art cranes allow us to lift sections of the tree with minimal impact to your property and surrounding landscape.',
  },
  {
    icon: <ThunderstormIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />,
    title: 'Emergency Storm Damage (24/7)',
    desc: 'Storms don\'t wait — and neither do we. Our emergency response team is available 24/7 to handle fallen trees, broken limbs, and storm debris. Rapid assessment, safe removal, and property protection when you need it most.',
  },
  {
    icon: <LandscapeIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />,
    title: 'Lot Clearing',
    desc: 'Preparing land for construction, landscaping, or development? We provide complete lot clearing services including tree removal, brush clearing, stump grinding, and debris hauling. Efficient work with minimal environmental disruption.',
  },
];

export default function ServicesPage() {
  return (
    <>
      <Box sx={{ background: 'linear-gradient(135deg, #1B4332, #2D6A4F)', color: 'white', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 2 }}>Our Services</Typography>
            <Typography sx={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: 600 }}>
              Comprehensive tree care solutions for residential and commercial properties in Indianapolis.
            </Typography>
          </AnimatedSection>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={4}>
          {services.map((s, i) => (
            <Grid size={{ xs: 12, md: 6 }} key={i}>
              <AnimatedSection delay={i * 0.08}>
                <Card sx={{ height: '100%', p: 1, transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-4px)' } }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ mb: 2 }}>{s.icon}</Box>
                    <Typography variant="h5" sx={{ mb: 1.5 }}>{s.title}</Typography>
                    <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>{s.desc}</Typography>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
