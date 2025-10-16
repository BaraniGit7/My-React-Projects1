import React from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';

const Review = ({ formData, handleBack, handleSubmit }) => {
  return (
    <Box sx={{ maxWidth: 600, margin: 'auto', mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Review Your Information
      </Typography>

      <Paper elevation={3} sx={{ p: 2, backgroundColor: '#f5f5f5', borderRadius: 2, whiteSpace: 'pre-wrap' }}>
        <Typography component="pre" sx={{ fontFamily: 'monospace', fontSize: 14 }}>
          {JSON.stringify(formData, null, 2)}
        </Typography>
      </Paper>

      <Box display="flex" justifyContent="space-between" mt={3}>
        <Button variant="contained" onClick={handleBack}>
          Back
        </Button>
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default Review;
