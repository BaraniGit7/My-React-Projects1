import { Backdrop, Box, Button, CircularProgress, Container, Skeleton } from "@mui/material";
import { useState } from "react"

const Backk=()=>{
    const [drop,setDrop]=useState(false);
    const handleClose=()=>{
        setDrop(false);
    }
    const handleOpen=()=>{
        setDrop(true);
    }
    return(
        <>
         <Box sx={{ pt: 0.5 }}>
              <Skeleton />
              <Skeleton width="160%" />
            </Box>
         <Skeleton/>
        <Button  sx={{textAlign:"center"}} onClick={handleOpen}>Click me</Button>
        <Container/>
        <Backdrop
        sx={(theme)=>({color:"#fff", zIndex:theme.zIndex.drawer + 1 })}
         open={drop}
            onClick={handleClose}>
                <CircularProgress color="inherit"/>
           </Backdrop>
           </>
           
        
    )
}
export default Backk;