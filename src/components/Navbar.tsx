'use client';
import {
  AppBar, Toolbar, Typography, Button, Box, Container, IconButton, Drawer,
  List, ListItem, ListItemButton, ListItemText,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import PhoneIcon from '@mui/icons-material/Phone';
import ParkIcon from '@mui/icons-material/Park';
import Link from 'next/link';
import { useState } from 'react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Expert Advice', href: '/expert-advice' },
  { label: 'Contact', href: '/contact-us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppBar position="sticky" sx={{ bgcolor: '#1B4332', boxShadow: '0 2px 10px rgba(0,0,0,0.15)' }}>
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between', py: 0.5 }}>
            <Box component={Link} href="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'white', gap: 1 }}>
              <ParkIcon sx={{ fontSize: 32, color: '#74C69D' }} />
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.1, fontSize: '1.1rem' }}>
                  MW Trees
                </Typography>
                <Typography sx={{ fontSize: '0.65rem', opacity: 0.8, letterSpacing: 1 }}>
                  ARBORIST PROFESSIONALS
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  component={Link}
                  href={link.href}
                  sx={{ color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                >
                  {link.label}
                </Button>
              ))}
              <Button
                variant="contained"
                startIcon={<PhoneIcon />}
                href="tel:317-578-0690"
                sx={{ ml: 1, bgcolor: '#40916C', '&:hover': { bgcolor: '#2D6A4F' } }}
              >
                317-578-0690
              </Button>
            </Box>

            <IconButton sx={{ display: { md: 'none' }, color: 'white' }} onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, pt: 2 }}>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.href} disablePadding>
                <ListItemButton component={Link} href={link.href} onClick={() => setOpen(false)}>
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Box sx={{ px: 2, pt: 2 }}>
            <Button variant="contained" fullWidth startIcon={<PhoneIcon />} href="tel:317-578-0690"
              sx={{ bgcolor: '#2D6A4F' }}>
              317-578-0690
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
