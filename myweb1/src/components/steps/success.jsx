import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

const Success = ({ data }) => (
  <Box textAlign="center">
    <Typography variant="h5" gutterBottom>
     Form Submitted Successfully!
    </Typography>
    <Typography variant="body1" gutterBottom>
      Here is the submitted data:
    </Typography>
    <Paper elevation={3} sx={{ p: 2, mt: 2, textAlign: 'left' }}>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </Paper>
  </Box>
);

export default Success;
