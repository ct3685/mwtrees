'use client';
import { Box, Container, Typography, Button, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';

export default function EmergencyArticle() {
  return (
    <>
      <Box sx={{ background: 'linear-gradient(135deg, #1B4332, #2D6A4F)', color: 'white', py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          <AnimatedSection>
            <Button component={Link} href="/expert-advice" startIcon={<ArrowBackIcon />} sx={{ color: '#B7E4C7', mb: 2 }}>Back to Expert Advice</Button>
            <Typography variant="h1" sx={{ fontSize: { xs: '2rem', md: '2.8rem' } }}>
              The Importance of 24/7 Emergency Tree Services
            </Typography>
          </AnimatedSection>
        </Container>
      </Box>
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
        <AnimatedSection>
          <Typography variant="h4" sx={{ mb: 2 }}>Why 24/7 Availability Matters</Typography>
          <Typography sx={{ mb: 3, lineHeight: 1.8, color: 'text.secondary' }}>
            Severe weather doesn&apos;t follow a 9-to-5 schedule. When a violent storm rolls through Indianapolis at 2 AM and drops a tree across your driveway, onto your roof, or into power lines, waiting until morning isn&apos;t an option. That&apos;s why Midwestern Tree Experts provides around-the-clock emergency tree services — because your safety can&apos;t wait.
          </Typography>

          <Typography variant="h4" sx={{ mb: 2 }}>Common Tree Emergencies</Typography>
          <List>
            {[
              'Fallen trees blocking roads, driveways, or structures',
              'Leaning trees threatening to fall on homes or vehicles',
              'Cracked or split trunks that could collapse at any moment',
              'Storm-damaged limbs hanging dangerously overhead',
              'Uprooted trees exposing underground utilities',
            ].map((item, i) => (
              <ListItem key={i} sx={{ py: 0.5 }}>
                <ListItemIcon><WarningAmberIcon sx={{ color: '#D4A017' }} /></ListItemIcon>
                <ListItemText primary={item} sx={{ '& .MuiListItemText-primary': { color: 'text.secondary' } }} />
              </ListItem>
            ))}
          </List>

          <Typography variant="h4" sx={{ mt: 4, mb: 2 }}>What Makes Emergency Work Different</Typography>
          <Typography sx={{ mb: 2, lineHeight: 1.8, color: 'text.secondary' }}>
            Emergency tree removal requires a fundamentally different approach than scheduled work. When our team responds to an emergency call, here&apos;s what sets the process apart:
          </Typography>
          <List>
            {[
              'Rapid Assessment — Our arborists quickly evaluate the situation, identify hazards, and develop a safe action plan.',
              'Specialized Equipment — Emergency jobs often require cranes, aerial lifts, and heavy rigging to safely handle unstable trees.',
              'Experienced Climbers — Our crew includes expert climbers trained to work in dangerous, unpredictable conditions.',
              'Property Protection — We take every precaution to prevent further damage during the removal process.',
            ].map((item, i) => (
              <ListItem key={i} sx={{ py: 0.5 }}>
                <ListItemIcon><CheckCircleIcon sx={{ color: '#2D6A4F' }} /></ListItemIcon>
                <ListItemText primary={item} sx={{ '& .MuiListItemText-primary': { color: 'text.secondary' } }} />
              </ListItem>
            ))}
          </List>

          <Typography variant="h4" sx={{ mt: 4, mb: 2 }}>Be Prepared Before the Storm</Typography>
          <Typography sx={{ mb: 2, lineHeight: 1.8, color: 'text.secondary' }}>
            While we&apos;re always ready to respond to emergencies, the best strategy is prevention. We recommend scheduling pre-season inspections to identify potential hazards before storm season. Our arborists can:
          </Typography>
          <Typography component="ul" sx={{ color: 'text.secondary', lineHeight: 2 }}>
            <li>Identify dead, diseased, or structurally compromised trees</li>
            <li>Remove dead limbs and reduce canopy weight</li>
            <li>Cable and brace trees with weak branch attachments</li>
            <li>Recommend removal of high-risk trees before they become emergencies</li>
          </Typography>
          <Typography sx={{ mt: 3, lineHeight: 1.8, color: 'text.secondary' }}>
            Don&apos;t wait for the next storm to find out which trees on your property are hazards. Call Midwestern Tree Experts at 317-578-0690 for a free risk assessment.
          </Typography>
        </AnimatedSection>
      </Container>
    </>
  );
}
