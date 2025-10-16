import React, { useState, useEffect } from "react";
import {
  Paper, Typography, Divider, Box, Button,
  FormControl, RadioGroup, FormControlLabel, FormLabel,
  FormHelperText, MenuItem, TextField, Radio
} from "@mui/material";

const PersonalInfo = ({ formData, setFormData, handleNext }) => {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    maritalStatus: "",
    gender: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
      const savedData = localStorage.getItem("personalInfo");
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        setValues(parsedData);
        setFormData((prev) => {
          const isEmpty = Object.keys(prev).length === 0;
          return isEmpty ? { ...prev, ...parsedData } : prev;
        });
      }
    
  }, [setFormData]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      localStorage.setItem("personalInfo", JSON.stringify(values));
    }, 500);
    return () => clearTimeout(timeout);
  }, [values]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    let tempErrors = {};
    if (!values.firstName.trim()) tempErrors.firstName = "First name is required";
    if (!values.lastName.trim()) tempErrors.lastName = "Last name is required";
    if (!values.maritalStatus) tempErrors.maritalStatus = "Select your marital status";
    if (!values.gender) tempErrors.gender = "Please select your gender";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setFormData((prev) => ({ ...prev, ...values }));
      handleNext();
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{
        maxWidth: 600,
        mx: "auto",
        mt: 5,
        borderRadius: 3,
        p: { xs: 3, sm: 4 },
        boxShadow: "0px 4px 20px rgba(0,0,0,0.1)"
      }}
    >
      <Typography variant="h5" fontWeight={600} textAlign="center" gutterBottom>
        PERSONAL DETAILS
      </Typography>
      <Divider sx={{ mb: 3 }} />

      <form onSubmit={handleSubmit}>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label="First Name"
            name="firstName"
            value={values.firstName}
            onChange={handleChange}
            error={!!errors.firstName}
            helperText={errors.firstName}
            fullWidth
            required
            autoComplete="given-name"
          />
          <TextField
            label="Last Name"
            name="lastName"
            value={values.lastName}
            onChange={handleChange}
            error={!!errors.lastName}
            helperText={errors.lastName}
            fullWidth
            autoComplete="family-name"
          />
          <TextField  sx={{textAlign:"left"}}
            select
            label="Marital Status"
            name="maritalStatus"
            value={values.maritalStatus}
            onChange={handleChange}
            error={!!errors.maritalStatus}
            helperText={errors.maritalStatus}
            fullWidth
            required
          >
            <MenuItem value="Single">Single</MenuItem>
            <MenuItem value="Married">Married</MenuItem>
            <MenuItem value="Divorced">Divorced</MenuItem>
          </TextField>

          <FormControl error={!!errors.gender} required>
            <FormLabel sx={{textAlign:"left"}}>Gender:</FormLabel>
            <RadioGroup
              row
              name="gender"
              value={values.gender}
              onChange={handleChange}
            >
              <FormControlLabel value="Male" control={<Radio />} label="Male" />
              <FormControlLabel value="Female" control={<Radio />} label="Female" />
              <FormControlLabel value="Other" control={<Radio />} label="Other" />
            </RadioGroup>
            <FormHelperText>{errors.gender}</FormHelperText>
          </FormControl>

          <Button variant="contained" type="submit">
            Next
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default PersonalInfo;
