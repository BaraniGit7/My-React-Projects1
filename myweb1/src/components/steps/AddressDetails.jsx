import React ,{ useEffect, useState } from "react"
import { Box, Button, Divider, MenuItem, Paper, TextField, Typography, } from "@mui/material";
const  AddressDetails=({formData,setFormData,handleNext,handleBack})=>{
    const [values,setValues]=useState(
        {
            address1:"",
            address2:"",
            city:"",
            state:"",
            country:"",
            pinCode:""
            
        }
    )
    const [errors,setErrors]=useState({});
    useEffect(()=>{
        const savedData=localStorage.getItem("addressDetails")
        if(savedData){
            const parsed=JSON.parse(savedData);
            setValues(parsed);
          setFormData((prev) => {
      const isEmpty = Object.keys(prev).length === 0;
      return isEmpty ? { ...prev, ...parsed } : prev;
    });
        }else{
            setValues(
                {
                    address1: formData.address1 || "",
                    address2: formData.address2 || "",
                    city: formData.city || "",
                    state: formData.state || "",
                    country: formData.country || "",
                    pinCode: formData.pinCode || "" 
                }
            )
        }
    },[])
   
    const handleChange =(e)=>{
        const {name,value}=e.target;
        setValues((prev)=>({
            ...prev,[name]:value
        }))
    }
      useEffect(()=>{
        localStorage.setItem("addressDetails",JSON.stringify(values))
    },[values]);
    
    const validate=()=>{
        let temp={};
        if(!values.address1.trim()){
            temp.address1="Address1 is Required"
        }
        if(!values.city.trim()){
            temp.city="City is  required"
    }
    if(!values.state.trim()){
        temp.state="State is required"
    }
    if(!values.country.trim()){
        temp.country="Country is required"
    }
    if(!values.pinCode.trim()){
        temp.pinCode="Pincode is required"
    }
    
    setErrors(temp);
    return Object.keys(temp).length===0;
}
const handleSubmit=(e)=>{
    e.preventDefault();
    if(validate()){
        setFormData((prev)=>({...prev,...values}))
        handleNext();
   
    }
}
return(
    <Paper elevation={4}
                sx={{maxWidth :600,mx: "auto" ,mt : 5, borderRadius:3, p:4,boxShadow:"0px 4px 20px rgba(0,0,0,0.1)"}} >
                    <Typography variant="h5" fontWeight={600} textAlign="center" gutterBottom p={2}>ADDRESS DETAILS</Typography>
                <Divider sx={{mb:3}} />
    <form onSubmit={handleSubmit}>
                
             <Box display= "flex" flexDirection="column" gap={5}>
            <TextField label="Address1" name="address1" value={values.address1} onChange={handleChange} error={!!errors.address1} helperText={errors.address1} fullWidth/>
            <TextField label="Address2" name="address2" value={values.address2} onChange={handleChange}  fullWidth/>
            <Box display="flex" gap={2} flexWrap="wrap">  <TextField  label="City"name="city" value={values.city} onChange={handleChange} error={!!errors.city} helperText={errors.city} fullWidth />
              <TextField  label="State"name="state" value={values.state} onChange={handleChange} error={!!errors.state} helperText={errors.state} fullWidth /></Box>
           <Box sx={{textAlign:"left"}} display= "flex" flexDirection="column" gap={2}> <TextField select label="Country"name="country" value={values.country} onChange={handleChange} error={!!errors.country} helperText={errors.country} fullWidth>
            <MenuItem value="INDIA">INDIA</MenuItem>
            <MenuItem value="AMERICA">AMERICA</MenuItem>
             <MenuItem value="ENGLAND">ENGLAND</MenuItem> <MenuItem value="CHINA">CHINA</MenuItem> <MenuItem value="NEPAL">NEPAL</MenuItem> <MenuItem value="RUSSIA">RUSSIA</MenuItem>
            <MenuItem value="CANADA">CANADA</MenuItem></TextField>
             <TextField  label="Pin Code" name="pinCode" value={values.pinCode} onChange={handleChange} error={!!errors.pinCode} helperText={errors.pinCode} fullWidth /></Box>
          
             <Box display="flex" justifyContent="space-between" mt={2} mb={2} p={2}>
          <Button onClick={handleBack} variant="contained" 
          sx={{px:4 ,py:1, borderRadius:2,textTransform:"none",fontWeight:500 }}>
            Back
          </Button>
          <Button   type="submit" variant="contained"    sx={{px:4 ,py:1, borderRadius:2,textTransform:"none",fontWeight:500 }}>
            Next
          </Button>
        </Box>
        </Box>
    </form>
    </Paper>
)
 
}
export default AddressDetails