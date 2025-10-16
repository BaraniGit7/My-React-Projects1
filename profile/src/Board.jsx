import React, { useState } from "react";
import {
  Box,
  Button,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  Grid,
  Paper,
} from "@mui/material";

const steps = [
  "Personal Info",
  "Address Details",
  "Account Setup",
  "Review & Submit",
];

const initialData = {
  firstName: "",
  lastName: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
  username: "",
  password: "",
};

function Board() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleNext = () => {
    if (validateStep()) {
      setActiveStep((prev) => prev + 1);
      setErrors({});
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
    setErrors({});
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateStep = () => {
    let currentErrors = {};
    switch (activeStep) {
      case 0:
        if (!formData.firstName.trim()) currentErrors.firstName = "First name is required";
        if (!formData.lastName.trim()) currentErrors.lastName = "Last name is required";
        if (!formData.email.trim()) {
          currentErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
          currentErrors.email = "Email is invalid";
        }
        break;
      case 1:
        if (!formData.address.trim()) currentErrors.address = "Address is required";
        if (!formData.city.trim()) currentErrors.city = "City is required";
        if (!formData.postalCode.trim()) currentErrors.postalCode = "Postal code is required";
        break;
      case 2:
        if (!formData.username.trim()) currentErrors.username = "Username is required";
        if (!formData.password.trim()) {
          currentErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
          currentErrors.password = "Password must be at least 6 characters";
        }
        break;
      default:
        break;
    }
    setErrors(currentErrors);
    return Object.keys(currentErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateStep()) {
      setSubmitted(true);
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                fullWidth
                error={!!errors.firstName}
                helperText={errors.firstName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                fullWidth
                error={!!errors.lastName}
                helperText={errors.lastName}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                fullWidth
                error={!!errors.email}
                helperText={errors.email}
              />
            </Grid>
          </Grid>
        );
      case 1:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                fullWidth
                error={!!errors.address}
                helperText={errors.address}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                fullWidth
                error={!!errors.city}
                helperText={errors.city}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Postal Code"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                fullWidth
                error={!!errors.postalCode}
                helperText={errors.postalCode}
              />
            </Grid>
          </Grid>
        );
      case 2:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                fullWidth
                error={!!errors.username}
                helperText={errors.username}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                fullWidth
                error={!!errors.password}
                helperText={errors.password}
              />
            </Grid>
          </Grid>
        );
      case 3:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Review your details
            </Typography>
            <Typography><strong>First Name:</strong> {formData.firstName}</Typography>
            <Typography><strong>Last Name:</strong> {formData.lastName}</Typography>
            <Typography><strong>Email:</strong> {formData.email}</Typography>
            <Typography><strong>Address:</strong> {formData.address}</Typography>
            <Typography><strong>City:</strong> {formData.city}</Typography>
            <Typography><strong>Postal Code:</strong> {formData.postalCode}</Typography>
            <Typography><strong>Username:</strong> {formData.username}</Typography>
          </Box>
        );
      default:
        return "Unknown step";
    }
  };

  if (submitted) {
    return (
      <Paper
        elevation={3}
        sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 5, textAlign: "center" }}
      >
        <Typography variant="h4" gutterBottom>
          Success!
        </Typography>
        <Typography>Your information has been submitted.</Typography>
        <Button
          sx={{ mt: 3 }}
          variant="contained"
          onClick={() => {
            setSubmitted(false);
            setActiveStep(0);
            setFormData(initialData);
          }}
        >
          Fill Another Form
        </Button>
      </Paper>
    );
  }

  return (
    <Paper
      elevation={3}
      sx={{ p: 4, maxWidth: 600, mx: "auto", mt: 5 }}
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
        activeStep === steps.length - 1 ? handleSubmit() : handleNext();
      }}
    >
      <Stepper activeStep={activeStep} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ mt: 4 }}>{renderStepContent(activeStep)}</Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mt: 3,
        }}
      >
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          variant="outlined"
        >
          Back
        </Button>

        <Button variant="contained" type="submit">
          {activeStep === steps.length - 1 ? "Submit" : "Next"}
        </Button>
      </Box>
    </Paper>
  );
}

export default Board;
