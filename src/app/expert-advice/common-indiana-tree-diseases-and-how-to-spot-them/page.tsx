'use client';
import { Box, Container, Typography, Button, Divider } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';

const diseases = [
  {
    name: 'Anthracnose',
    affected: 'Sycamores, Oaks, Maples',
    symptoms: 'Brown or tan dead spots on leaves, premature leaf drop, cankers on twigs and branches. Sycamores are especially susceptible in cool, wet springs.',
    action: 'Prune affected branches, improve air circulation, and remove fallen leaves. Severe cases may require fungicide treatment.',
  },
  {
    name: 'Verticillium Wilt',
    affected: 'Maples, Redbuds, Catalpas, Elms',
    symptoms: 'Sudden wilting of leaves on one or more branches, yellowing and browning of foliage, streaked or discolored sapwood. Can kill branches or entire trees.',
    action: 'Remove infected branches well below visible symptoms. There is no chemical cure — focus on maintaining tree vigor through proper watering and fertilization.',
  },
  {
    name: 'Root Rot (Phytophthora)',
    affected: 'Many species, especially in poorly drained soils',
    symptoms: 'Yellowing leaves, stunted growth, crown dieback, dark and mushy roots. Often caused by overwatering or poor drainage.',
    action: 'Improve drainage, reduce irrigation, and remove severely affected trees. Prevention through proper planting and soil management is key.',
  },
  {
    name: 'Tar Spot',
    affected: 'Maples (especially Silver and Norway Maples)',
    symptoms: 'Black, tar-like spots on leaves in late summer and fall. Primarily cosmetic — rarely causes serious harm to the tree.',
    action: 'Rake and dispose of fallen leaves to reduce fungal spores. Fungicide treatment is generally not necessary for established trees.',
  },
  {
    name: 'Fire Blight',
    affected: 'Crabapples, Pears, Hawthorns',
    symptoms: 'Blackened, wilted shoots that look scorched by fire. "Shepherd\'s crook" bending of branch tips. Bacterial ooze may be visible in warm, humid weather.',
    action: 'Prune infected branches at least 12 inches below visible symptoms. Sterilize tools between cuts. Avoid heavy nitrogen fertilization which promotes susceptible new growth.',
  },
];

export default function DiseasesArticle() {
  return (
    <>
      <Box sx={{ background: 'linear-gradient(135deg, #1B4332, #2D6A4F)', color: 'white', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          <AnimatedSection>
            <Button component={Link} href="/expert-advice" startIcon={<ArrowBackIcon />} sx={{ color: '#B7E4C7', mb: 2 }}>Back to Expert Advice</Button>
            <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
              Common Indiana Tree Diseases and How to Spot Them
            </Typography>
          </AnimatedSection>
        </Container>
      </Box>
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
        <AnimatedSection>
          <Typography sx={{ mb: 4, lineHeight: 1.8, color: 'text.secondary' }}>
            Indiana&apos;s diverse climate and tree species make our landscapes beautiful — but they also create conditions where tree diseases can thrive. Early detection is critical. Here are the most common tree diseases our arborists encounter in the Indianapolis area.
          </Typography>

          {diseases.map((d, i) => (
            <Box key={i} sx={{ mb: 4 }}>
              <Typography variant="h4" sx={{ mb: 0.5 }}>{d.name}</Typography>
              <Typography sx={{ mb: 1, color: '#2D6A4F', fontWeight: 600, fontSize: '0.95rem' }}>
                Commonly affects: {d.affected}
              </Typography>
              <Typography sx={{ mb: 1, lineHeight: 1.8, color: 'text.secondary' }}>
                <strong>Symptoms:</strong> {d.symptoms}
              </Typography>
              <Typography sx={{ mb: 2, lineHeight: 1.8, color: 'text.secondary' }}>
                <strong>What to do:</strong> {d.action}
              </Typography>
              {i < diseases.length - 1 && <Divider />}
            </Box>
          ))}

          <Box sx={{ bgcolor: '#f0f7f2', p: 4, borderRadius: 3, mt: 4 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>Prevention Tips</Typography>
            <Typography component="ul" sx={{ color: 'text.secondary', lineHeight: 2, pl: 2 }}>
              <li>Schedule annual tree inspections with a certified arborist</li>
              <li>Maintain proper pruning to improve air circulation</li>
              <li>Water trees deeply during drought but avoid overwatering</li>
              <li>Mulch around the base (but not against the trunk)</li>
              <li>Remove and dispose of diseased branches and fallen leaves promptly</li>
              <li>Choose disease-resistant varieties when planting new trees</li>
            </Typography>
            <Typography sx={{ mt: 2, color: 'text.secondary' }}>
              If you notice signs of disease on your trees, contact Midwestern Tree Experts at 317-578-0690 for a professional assessment. Early intervention can often save a tree — and prevent the disease from spreading to healthy trees nearby.
            </Typography>
          </Box>
        </AnimatedSection>
      </Container>
    </>
  );
}
