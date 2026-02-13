'use client';
import { Box, TextField, Button, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

export default function ContactForm() {
  return (
    <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      <Typography variant="h5" sx={{ mb: 1 }}>Send Us a Message</Typography>
      <TextField label="Full Name" fullWidth required />
      <TextField label="Email Address" type="email" fullWidth required />
      <TextField label="Phone Number" fullWidth />
      <TextField label="Service Needed" select fullWidth SelectProps={{ native: true }}>
        <option value="">Select a service...</option>
        <option>Tree Removal</option>
        <option>Tree Trimming & Pruning</option>
        <option>Stump Grinding</option>
        <option>Crane-Assisted Removal</option>
        <option>Emergency Storm Damage</option>
        <option>Lot Clearing</option>
        <option>Other</option>
      </TextField>
      <TextField label="Tell us about your project" multiline rows={4} fullWidth />
      <Button variant="contained" size="large" endIcon={<SendIcon />} sx={{ alignSelf: 'flex-start' }}>
        Get a Free Quote
      </Button>
    </Box>
  );
}
