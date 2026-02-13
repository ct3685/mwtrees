'use client';
import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';

const articles = [
  {
    title: 'Crane Tree Removal Services in Indianapolis',
    slug: 'crane-tree-removal-services-in-indianapolis',
    excerpt: 'Discover how crane-assisted tree removal provides enhanced safety, efficiency, and minimal property impact for complex tree removal projects in Indianapolis.',
  },
  {
    title: 'The Importance of 24/7 Emergency Tree Services',
    slug: 'the-importance-of-24-7-emergency-tree-services',
    excerpt: 'Learn why immediate response to storm damage and fallen trees is critical for protecting your property and ensuring safety.',
  },
  {
    title: 'Common Indiana Tree Diseases and How to Spot Them',
    slug: 'common-indiana-tree-diseases-and-how-to-spot-them',
    excerpt: 'Identify the most common tree diseases affecting Indiana landscapes and learn prevention tips from certified arborists.',
  },
];

export default function ExpertAdvicePage() {
  return (
    <>
      <Box sx={{ background: 'linear-gradient(135deg, #1B4332, #2D6A4F)', color: 'white', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <AnimatedSection>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 2 }}>Expert Advice</Typography>
            <Typography sx={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: 600 }}>
              Tips, insights, and guidance from our team of certified arborists.
            </Typography>
          </AnimatedSection>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Grid container spacing={4}>
          {articles.map((a, i) => (
            <Grid size={{ xs: 12, md: 4 }} key={i}>
              <AnimatedSection delay={i * 0.1}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s', '&:hover': { transform: 'translateY(-4px)' } }}>
                  <Box sx={{ height: 8, bgcolor: '#2D6A4F' }} />
                  <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="h5" sx={{ mb: 2 }}>{a.title}</Typography>
                    <Typography color="text.secondary" sx={{ mb: 3, flexGrow: 1 }}>{a.excerpt}</Typography>
                    <Button component={Link} href={`/expert-advice/${a.slug}`} endIcon={<ArrowForwardIcon />} sx={{ color: '#2D6A4F', alignSelf: 'flex-start' }}>
                      Read Article
                    </Button>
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
