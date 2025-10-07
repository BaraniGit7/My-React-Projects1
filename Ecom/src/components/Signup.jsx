
import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { Link,useNavigate} from "react-router-dom";

function SignupForm(){
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [confirm,setConfirm]=useState("");
    const [message,setMessage]=useState("");
    const navigate= useNavigate();
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!email|| !password||!confirm){
            setMessage("all fields are required");
            return;
        }
        if(password!==confirm){
            setMessage("password doesn't match");
            return;
        }
        const users=JSON.parse(localStorage.getItem("users"))||[];
        if(users.find((user)=>user.email===email)){
            setMessage("user already exists");
            return;
        }
        users.push({email,password});
        localStorage.setItem("users",JSON.stringify(users));
        setMessage("sign up Successful! redirecting to login");
        setEmail("");
        setPassword("");
        setConfirm("");
        setTimeout(()=>{navigate('/')},1500);

    };
    return(
        <Box maxWidth={400} mx="auto" mt={5} p={3} border="1px solid #ccc" borderRadius={2} boxShadow={2}>
            <Typography variant="h5" mb={2} align="center">Sign Up</Typography>
            {message && (
                <Typography variant="body1" color={message.includes("successfull")? "green":"error" }
            mb={2} align="center">{message}</Typography>)}
            <form onSubmit={handleSubmit} noValidate>
                <TextField fullWidth type="email" label="Email" margin="normal" value={email} onChange={(e)=> setEmail(e.target.value)} required/>
                    <TextField fullWidth type="password" label="Password" margin="normal" value={password} onChange={(e)=>setPassword(e.target.value)} required/>
                        <TextField fullWidth type="password" label="Confirm Password" margin="normal" value={confirm} onChange={(e)=>setConfirm(e.target.value)} required/>
                        <Button fullWidth variant="contained" color="primary" type="submit" sx={{mt:2}}>Sign up</Button>
            </form>
            <Typography mt={2} align="center">
                Already have an account? <Link to="/">Login</Link>
            </Typography>
        </Box>
    );
}
export default SignupForm;