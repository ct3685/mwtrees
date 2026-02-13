'use client';
import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails, Button } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';

const faqs = [
  { q: 'When is crane-assisted tree removal necessary?', a: 'Crane removal is ideal for large trees near structures, trees in tight spaces with limited access, dead or hazardous trees that are unsafe to climb, and situations where minimizing property damage is critical.' },
  { q: 'Is crane tree removal safe?', a: 'Yes. Crane-assisted removal is often safer than traditional methods because it provides controlled lifting and lowering of tree sections, reducing the risk of unpredictable falls. Our certified operators follow strict safety protocols.' },
  { q: 'How much does crane tree removal cost?', a: 'Cost varies based on tree size, location, complexity, and access. Contact us for a free estimate — we\'ll assess your specific situation and provide a transparent quote.' },
  { q: 'How long does crane removal take?', a: 'Most crane-assisted removals are completed in a single day, often in just a few hours. The efficiency of crane removal typically saves significant time compared to traditional methods.' },
];

export default function CraneArticle() {
  return (
    <>
      <Box sx={{ background: 'linear-gradient(135deg, #1B4332, #2D6A4F)', color: 'white', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          <AnimatedSection>
            <Button component={Link} href="/expert-advice" startIcon={<ArrowBackIcon />} sx={{ color: '#B7E4C7', mb: 2 }}>Back to Expert Advice</Button>
            <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
              Crane Tree Removal Services in Indianapolis
            </Typography>
          </AnimatedSection>
        </Container>
      </Box>
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
        <AnimatedSection>
          <Typography variant="h4" sx={{ mb: 2 }}>Understanding the Need for Crane-Assisted Tree Removal</Typography>
          <Typography sx={{ mb: 3, lineHeight: 1.8, color: 'text.secondary' }}>
            Not every tree removal is straightforward. Large trees near homes, power lines, or other structures present unique challenges that require specialized equipment and expertise. Crane-assisted tree removal has become the gold standard for handling complex removals safely and efficiently.
          </Typography>
          <Typography sx={{ mb: 4, lineHeight: 1.8, color: 'text.secondary' }}>
            At Midwestern Tree Experts, we utilize state-of-the-art cranes operated by certified professionals to handle even the most challenging tree removal projects in Indianapolis and surrounding areas.
          </Typography>

          <Typography variant="h4" sx={{ mb: 2 }}>Benefits of Crane-Assisted Removal</Typography>

          <Typography variant="h5" sx={{ mb: 1, color: '#2D6A4F' }}>Enhanced Safety</Typography>
          <Typography sx={{ mb: 3, lineHeight: 1.8, color: 'text.secondary' }}>
            Traditional tree removal in confined spaces often involves climbing and rigging sections of the tree — a process that carries inherent risks. Cranes eliminate much of this danger by allowing our team to lift and lower tree sections in a controlled manner, keeping our crew and your property safer.
          </Typography>

          <Typography variant="h5" sx={{ mb: 1, color: '#2D6A4F' }}>Efficiency and Time-Saving</Typography>
          <Typography sx={{ mb: 3, lineHeight: 1.8, color: 'text.secondary' }}>
            What might take days with traditional methods can often be completed in hours with crane assistance. The crane lifts large sections at once, dramatically reducing the time spent on site and minimizing disruption to your daily life.
          </Typography>

          <Typography variant="h5" sx={{ mb: 1, color: '#2D6A4F' }}>Minimal Property Impact</Typography>
          <Typography sx={{ mb: 4, lineHeight: 1.8, color: 'text.secondary' }}>
            One of the greatest advantages of crane removal is the precision it offers. Rather than dropping sections onto your lawn or garden, the crane lifts them up and over obstacles, protecting landscaping, fences, driveways, and structures.
          </Typography>

          <Typography variant="h4" sx={{ mb: 2 }}>Serving Residential and Commercial Clients</Typography>
          <Typography sx={{ mb: 4, lineHeight: 1.8, color: 'text.secondary' }}>
            Whether you&apos;re a homeowner with a massive oak threatening your roof or a property manager clearing trees for a commercial development, our crane services are tailored to meet your needs. We work with HOAs, municipalities, construction companies, and individual property owners throughout Indianapolis.
          </Typography>

          <Typography variant="h4" sx={{ mb: 2 }}>Why Choose Midwestern Tree Experts?</Typography>
          <Typography sx={{ mb: 4, lineHeight: 1.8, color: 'text.secondary' }}>
            With over 20 years of experience, certified arborists on staff, and state-of-the-art crane equipment, Midwestern Tree Experts is the trusted choice for crane tree removal in Indianapolis. We carry full insurance, provide free estimates, and guarantee your satisfaction.
          </Typography>

          <Typography variant="h4" sx={{ mb: 3 }}>Frequently Asked Questions</Typography>
          {faqs.map((faq, i) => (
            <Accordion key={i} sx={{ mb: 1 }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight={600}>{faq.q}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography color="text.secondary">{faq.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </AnimatedSection>
      </Container>
    </>
  );
}
