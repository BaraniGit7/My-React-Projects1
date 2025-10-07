import { Box, Button, TextField, Typography, Link } from "@mui/material";
import {useState} from "react";
import{Link as RouterLink, useNavigate } from 'react-router-dom';
function Login(){
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const[message,setMessage]=useState('');
    const navigate = useNavigate();

    const handleSubmit=(e)=>{
        e.preventDefault();
        const users=JSON.parse(localStorage.getItem("users"))|| [];
        const user= users.find(
            (user)=> user.email === email && user.password === password);
            if(user){
                setMessage("Login successfull");
                setTimeout(()=>{navigate('/home')},1000)
            }else{
                setMessage("Invalid email or password");
            }
        };
        return(
            <Box maxWidth={400} mx="auto" mt={5} p={3} border="1px solid #ccc" borderRadius={2} boxShadow={2}>
                <Typography variant="h5" mb={2} align="center">Login</Typography>
            {message && (
                <Typography variant="body2" color={message.includes("successfull")? "green": "error"} mb={2} align="center">{message}</Typography>
            )}
            <form onSubmit={handleSubmit} noValidate>
                <TextField fullWidth type="email" label="Email" margin="normal" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
                    <TextField fullWidth type="password" label="Password" margin="normal" value={password} onChange={(e)=>setPassword(e.target.value)} required />
                        <Button fullWidth variant="contained" color="primary" type="submit" sx={{mt:2}}>Login</Button>
                        <Typography mt={2} align="center">
                                Don't have an account?{" "}
                            <Link component={RouterLink} to="/signup">Sign up</Link></Typography> </form></Box>
        );
}
export default  Login;