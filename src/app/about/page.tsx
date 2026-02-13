'use client';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import NaturePeopleIcon from '@mui/icons-material/NaturePeople';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import GroupsIcon from '@mui/icons-material/Groups';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import AnimatedSection from '@/components/AnimatedSection';

const values = [
  { icon: <VerifiedUserIcon sx={{ fontSize: 44, color: '#2D6A4F' }} />, title: 'Certified Arborists', desc: 'Our team includes ISA-certified arborists who bring expert knowledge to every project.' },
  { icon: <GroupsIcon sx={{ fontSize: 44, color: '#2D6A4F' }} />, title: 'Experienced Team', desc: 'Over two decades of hands-on experience in tree care, removal, and emergency response.' },
  { icon: <NaturePeopleIcon sx={{ fontSize: 44, color: '#2D6A4F' }} />, title: 'Community Focused', desc: 'Proudly serving Indianapolis and surrounding communities with reliable, honest service.' },
  { icon: <EmojiEventsIcon sx={{ fontSize: 44, color: '#2D6A4F' }} />, title: 'Safety First', desc: 'Every job follows strict safety protocols to protect your property, family, and our crew.' },
];

export default function AboutPage() {
  return (
    <>
      <Box sx={{ background: 'linear-gradient(135deg, #1B4332, #2D6A4F)', color: 'white', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 2 }}>About Us</Typography>
            <Typography sx={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: 600 }}>
              Over two decades of trusted tree care in Indianapolis, Indiana.
            </Typography>
          </AnimatedSection>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={6} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <AnimatedSection>
              <Typography variant="h3" sx={{ mb: 3 }}>Our Story</Typography>
              <Typography sx={{ mb: 2, lineHeight: 1.8, color: 'text.secondary' }}>
                Arborist Professionals by Mid-Western Tree Experts has been a trusted name in Indianapolis tree care
                for over 20 years. What started as a small, family-oriented operation has grown into one of the region&apos;s
                most respected tree service companies.
              </Typography>
              <Typography sx={{ mb: 2, lineHeight: 1.8, color: 'text.secondary' }}>
                Our team of certified arborists and expert climbers brings unmatched skill and dedication to every
                project — from routine trimming to complex crane-assisted removals and 24/7 emergency storm response.
              </Typography>
              <Typography sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
                We believe in doing the job right the first time, treating every property like our own, and leaving
                your yard cleaner than we found it. That commitment to excellence is why homeowners and businesses
                across Indiana trust Mid-Western Tree Experts.
              </Typography>
            </AnimatedSection>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <AnimatedSection delay={0.2}>
              <Box sx={{
                bgcolor: '#f0f7f2', borderRadius: 4, p: 5, textAlign: 'center',
                border: '2px solid #d8f3dc',
              }}>
                <Typography variant="h1" sx={{ color: '#2D6A4F', fontSize: '4rem', mb: 1 }}>20+</Typography>
                <Typography variant="h5" sx={{ mb: 2 }}>Years of Experience</Typography>
                <Typography color="text.secondary">
                  Serving Indianapolis and surrounding communities with professional tree care since day one.
                </Typography>
              </Box>
            </AnimatedSection>
          </Grid>
        </Grid>
      </Container>

      <Box sx={{ bgcolor: '#f0f7f2', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h3" align="center" sx={{ mb: 6 }}>Our Values</Typography>
          </AnimatedSection>
          <Grid container spacing={3}>
            {values.map((v, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                <AnimatedSection delay={i * 0.1}>
                  <Card sx={{ height: '100%', textAlign: 'center', p: 3 }}>
                    <CardContent>
                      <Box sx={{ mb: 2 }}>{v.icon}</Box>
                      <Typography variant="h6" sx={{ mb: 1 }}>{v.title}</Typography>
                      <Typography color="text.secondary">{v.desc}</Typography>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
}
