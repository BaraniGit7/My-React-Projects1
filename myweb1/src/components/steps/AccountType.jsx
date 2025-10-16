import React,{ useState, useEffect } from "react";
import { TextField, Box, Button, Paper, Typography, Divider } from "@mui/material";

const AccountType = ({ formData, setFormData, handleNext, handleBack }) => {
  const [values, setValues] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

 
  useEffect(() => {
    const saved = localStorage.getItem("AccountType");
    if (saved) {
      const parsed = JSON.parse(saved);
      setValues(parsed);
      setFormData((prev)=>{
                const isEmpty=Object.keys(prev).length===0;
                return isEmpty? ({...prev,...parsed}):prev});
    } else {
      setValues({
        email: formData.email || "",
        password: formData.password || ""
      });
    }
  }, [formData, setFormData]);

  useEffect(() => {
    localStorage.setItem("AccountType", JSON.stringify(values));
  }, [values]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const temp = {};
    if (!values.email.trim()) {
      temp.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      temp.email = "Invalid email format";
    }

    if (!values.password.trim()) {
      temp.password = "Password is required";
    } else if (values.password.length < 6) {
      temp.password = "Password must be at least 6 characters";
    }

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setFormData((prev) => ({ ...prev, ...values}));
      handleNext();
    }
  };

  return (
    <Paper elevation={3}
                sx={{maxWidth :600,mx: "auto" ,mt : 5, borderRadius:3, p:{xs:3 ,sm:4 }, boxShadow:"0px 4px 20px rgba(0,0,0,0.1)"}} >
                    <Typography variant="h5" fontWeight={600} textAlign="center" gutterBottom>PERSONAL DETAILS</Typography>
                <Divider sx={{mb:3}} />
    <form onSubmit={handleSubmit}>
      <Box display="flex" flexDirection="column" gap={5}>
        <TextField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={!!errors.email}
          helperText={errors.email}
          fullWidth
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          error={!!errors.password}
          helperText={errors.password}
          fullWidth
        />
      <Box display="flex" justifyContent="space-between" mt={3}>
               <Button onClick={handleBack} variant="contained" 
               sx={{px:4 ,py:1, borderRadius:2,textTransform:"none",fontWeight:500 }}>
                 Back
               </Button>
               <Button  type="submit" variant="contained"    sx={{px:4 ,py:1, borderRadius:2,textTransform:"none",fontWeight:500 }}>
                 Next
               </Button>
               </Box>
      </Box>
    </form>
    </Paper>
  );
};

export default AccountType;
