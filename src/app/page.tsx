'use client';
import { Box, Container, Typography, Button, Grid, Card, CardContent, Chip } from '@mui/material';
import ForestIcon from '@mui/icons-material/Forest';
import EngineeringIcon from '@mui/icons-material/Engineering';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import VerifiedIcon from '@mui/icons-material/Verified';
import NatureIcon from '@mui/icons-material/Nature';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import PhoneIcon from '@mui/icons-material/Phone';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';

const services = [
  { icon: <ForestIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />, title: 'Expert Assessment', desc: 'Evaluation of dead, diseased, or hazardous trees by certified pros.' },
  { icon: <EngineeringIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />, title: 'Champion Climbers', desc: 'Skilled technicians with specialized training for safe removal.' },
  { icon: <PrecisionManufacturingIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />, title: 'Crane-Assisted Methods', desc: 'Precision equipment for minimal impact to surroundings.' },
  { icon: <VerifiedIcon sx={{ fontSize: 48, color: '#2D6A4F' }} />, title: 'Customer Satisfaction', desc: 'Site left clean, safe, and ready for your next landscape project.' },
];

const trimFeatures = [
  { icon: <NatureIcon />, title: 'Boost Tree Vitality', desc: 'Regular pruning promotes healthy growth and extends the life of your trees.' },
  { icon: <HealthAndSafetyIcon />, title: 'Eliminate Safety Risks', desc: 'Remove dead branches and hazardous limbs before they cause damage.' },
  { icon: <AutoAwesomeIcon />, title: 'Shape a Beautiful Canopy', desc: 'Professional shaping enhances curb appeal and property value.' },
  { icon: <CleaningServicesIcon />, title: 'Leave No Debris Behind', desc: 'Complete cleanup included with every service — your yard stays pristine.' },
];

const articles = [
  { title: 'Crane Tree Removal Services in Indianapolis', slug: 'crane-tree-removal-services-in-indianapolis', excerpt: 'Learn how crane-assisted removal makes even the most complex jobs safe and efficient.' },
  { title: 'The Importance of 24/7 Emergency Tree Services', slug: 'the-importance-of-24-7-emergency-tree-services', excerpt: 'Storm damage doesn\'t wait — find out why immediate response matters.' },
  { title: 'Common Indiana Tree Diseases and How to Spot Them', slug: 'common-indiana-tree-diseases-and-how-to-spot-them', excerpt: 'Identify common threats to Indiana trees and protect your landscape.' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Box sx={{
        background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 50%, #1a1a2e 100%)',
        color: 'white', py: { xs: 10, md: 16 }, position: 'relative', overflow: 'hidden',
      }}>
        <Box sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 80% 20%, rgba(116,198,157,0.15) 0%, transparent 50%)', pointerEvents: 'none' }} />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <AnimatedSection>
            <Chip label="Available 24/7 — Emergency Service" sx={{ mb: 3, bgcolor: 'rgba(116,198,157,0.2)', color: '#B7E4C7', fontWeight: 600 }} />
            <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.8rem' }, mb: 2, maxWidth: 700, lineHeight: 1.1 }}>
              Trusted Tree Care &amp; Removal Services
            </Typography>
            <Typography sx={{ fontSize: { xs: '1.1rem', md: '1.3rem' }, mb: 4, maxWidth: 600, opacity: 0.9, lineHeight: 1.7 }}>
              Rely on our certified arborists and expert climbers for safe, efficient, and precise tree care.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button variant="contained" size="large" component={Link} href="/contact-us"
                sx={{ bgcolor: '#40916C', '&:hover': { bgcolor: '#2D6A4F' }, px: 4, py: 1.5 }}>
                Get a Free Quote
              </Button>
              <Button variant="outlined" size="large" startIcon={<PhoneIcon />} href="tel:317-578-0690"
                sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: '#74C69D', bgcolor: 'rgba(255,255,255,0.05)' }, px: 4, py: 1.5 }}>
                Emergency Service
              </Button>
            </Box>
          </AnimatedSection>
        </Container>
      </Box>

      {/* Services Grid */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <AnimatedSection>
          <Typography variant="h2" align="center" sx={{ mb: 1, fontSize: { xs: '2rem', md: '2.5rem' } }}>
            Why Choose Mid-Western Tree Experts?
          </Typography>
          <Typography align="center" sx={{ mb: 6, color: 'text.secondary', maxWidth: 600, mx: 'auto' }}>
            Over two decades of experience delivering safe, reliable tree care to Indianapolis and surrounding communities.
          </Typography>
        </AnimatedSection>
        <Grid container spacing={3}>
          {services.map((s, i) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
              <AnimatedSection delay={i * 0.1}>
                <Card sx={{ height: '100%', textAlign: 'center', p: 3, transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-8px)' } }}>
                  <CardContent>
                    <Box sx={{ mb: 2 }}>{s.icon}</Box>
                    <Typography variant="h6" sx={{ mb: 1 }}>{s.title}</Typography>
                    <Typography color="text.secondary">{s.desc}</Typography>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Tree Trimming */}
      <Box sx={{ bgcolor: '#f0f7f2', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h2" align="center" sx={{ mb: 1, fontSize: { xs: '2rem', md: '2.5rem' } }}>
              Professional Tree Trimming &amp; Pruning
            </Typography>
            <Typography align="center" sx={{ mb: 6, color: 'text.secondary', maxWidth: 600, mx: 'auto' }}>
              Keep your trees healthy, safe, and beautiful with expert trimming from certified arborists.
            </Typography>
          </AnimatedSection>
          <Grid container spacing={3}>
            {trimFeatures.map((f, i) => (
              <Grid size={{ xs: 12, sm: 6 }} key={i}>
                <AnimatedSection delay={i * 0.1}>
                  <Box sx={{ display: 'flex', gap: 2, p: 3, bgcolor: 'white', borderRadius: 3, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                    <Box sx={{ color: '#2D6A4F', mt: 0.5 }}>{f.icon}</Box>
                    <Box>
                      <Typography variant="h6" sx={{ mb: 0.5 }}>{f.title}</Typography>
                      <Typography color="text.secondary">{f.desc}</Typography>
                    </Box>
                  </Box>
                </AnimatedSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Expert Advice */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <AnimatedSection>
          <Typography variant="h2" align="center" sx={{ mb: 1, fontSize: { xs: '2rem', md: '2.5rem' } }}>
            Expert Advice
          </Typography>
          <Typography align="center" sx={{ mb: 6, color: 'text.secondary' }}>
            Tips and insights from our certified arborists.
          </Typography>
        </AnimatedSection>
        <Grid container spacing={3}>
          {articles.map((a, i) => (
            <Grid size={{ xs: 12, md: 4 }} key={i}>
              <AnimatedSection delay={i * 0.1}>
                <Card sx={{ height: '100%', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-4px)' } }}>
                  <Box sx={{ height: 8, bgcolor: '#2D6A4F' }} />
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" sx={{ mb: 1.5 }}>{a.title}</Typography>
                    <Typography color="text.secondary" sx={{ mb: 2 }}>{a.excerpt}</Typography>
                    <Button component={Link} href={`/expert-advice/${a.slug}`} endIcon={<ArrowForwardIcon />} sx={{ color: '#2D6A4F' }}>
                      Read More
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA */}
      <Box sx={{ background: 'linear-gradient(135deg, #1B4332, #2D6A4F)', color: 'white', py: { xs: 6, md: 8 } }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <AnimatedSection>
            <Typography variant="h3" sx={{ mb: 2, fontSize: { xs: '1.8rem', md: '2.3rem' } }}>
              Ready for Professional Tree Care?
            </Typography>
            <Typography sx={{ mb: 4, opacity: 0.9, fontSize: '1.1rem' }}>
              Call us today for a free estimate or schedule an appointment with our certified arborists.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="contained" size="large" startIcon={<PhoneIcon />} href="tel:317-578-0690"
                sx={{ bgcolor: '#40916C', '&:hover': { bgcolor: '#74C69D' }, px: 4 }}>
                Call 317-578-0690
              </Button>
              <Button variant="outlined" size="large" component={Link} href="/contact-us"
                sx={{ borderColor: 'white', color: 'white', '&:hover': { borderColor: '#74C69D' }, px: 4 }}>
                Contact Us Online
              </Button>
            </Box>
          </AnimatedSection>
        </Container>
      </Box>
    </>
  );
}
