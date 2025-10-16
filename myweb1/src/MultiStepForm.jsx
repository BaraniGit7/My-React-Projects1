import React, { useState, useEffect } from 'react';
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Typography,
} from '@mui/material';

import PersonalInfo from './components/steps/PersonalInfo';
import AddressDetails from './components/steps/AddressDetails';
import AccountType from './components/steps/AccountType';
import Review from './components/steps/Review';
import Success from './components/steps/success';

const steps = ['Personal Info', 'Address', 'Account Setup', 'Review'];

const MultiStepForm = () => {
  const [sp, setSp] = useState(0);
  const [formData, setFormData] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('multiStepForm');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('multiStepForm', JSON.stringify(formData));
  }, [formData]);

  const nextStep = () => setSp((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setSp((prev) => Math.max(prev - 1, 0));

  const handleSubmit = () => {
    setIsSubmitted(true);
    localStorage.removeItem('multiStepForm');
  };

  return (
    <Box
      sx={{
        width: '80vw',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'auto',
        py: { xs: 4, sm: 6 },
        p: 1,
        mt:0,
        mb:0
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: '100%',
          maxWidth: 800,
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          backgroundColor: '#f5f4f4ff',
          boxShadow: '0px 6px 30px rgba(0, 0, 0, 0.08)',
        }}
      >
        <Typography
          variant="h4"
          textAlign="center"
          fontWeight={600}
          mb={4}
          sx={{ color: '#1976d2' }}
        >
          Multi-Step Form
        </Typography>

        <Stepper activeStep={sp} alternativeLabel sx={{ mb: 5 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>

        {!isSubmitted ? (
          <Box sx={{ transition: 'all 0.3s ease-in-out' }}>
            {sp === 0 && (
              <PersonalInfo
                formData={formData}
                setFormData={setFormData}
                handleNext={nextStep}
              />
            )}
            {sp === 1 && (
              <AddressDetails
                formData={formData}
                setFormData={setFormData}
                handleNext={nextStep}
                handleBack={prevStep}
              />
            )}
            {sp === 2 && (
              <AccountType
                formData={formData}
                setFormData={setFormData}
                handleNext={nextStep}
                handleBack={prevStep}
              />
            )}
            {sp === 3 && (
              <Review
                formData={formData}
                handleBack={prevStep}
                handleSubmit={handleSubmit}
              />
            )}
          </Box>
        ) : (
          <Success data={formData} />
        )}
      </Paper>
    </Box>
  );
};

export default MultiStepForm;
