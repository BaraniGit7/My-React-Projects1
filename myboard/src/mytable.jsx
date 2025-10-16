import React from "react"; 
import {
  Delete,
  Edit,
  ImportContactsRounded,
  Password,
  RemoveRedEyeOutlined,
  LoopRounded,
  Search,
  AttachFile,
} from "@mui/icons-material";
import {
  Box,
  Table,
  InputBase,
  Paper,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Typography,
  Button,
  useMediaQuery,
  useTheme,
  Pagination,
} from "@mui/material";
import { useState } from "react";

function MyBoard() {
  const [files,setFiles]=useState({});
  const [dialogue,setDialogue]=useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); 

  const val = [
    { sno: "1", seafer: "K R ashwathy | ash@gmail.com | 9791917536", ship: "Ms Training Ship 1", role: "Deck Rating" },
    { sno: "2", seafer: "Michael | mick@gmail.com | 9775647536", ship: "Ms Training Ship 1", role: "Deck Rating" },
    { sno: "3", seafer: "Ramachandran Anath | ramacha@gmail.com | 9791917536", ship: "Ms Training Ship 1", role: "Deck Rating" },
    { sno: "4", seafer: "Ramachandran Anath | ramacha@gmail.com | 9791917536", ship: "Ms Training Ship 1", role: "Deck Rating" },
    { sno: "5", seafer: "Ramachandran Anath | ramacha@gmail.com | 9791917536", ship: "Ms Training Ship 1", role: "Deck Rating" },
    { sno: "6", seafer: "Ramachandran Anath | ramacha@gmail.com | 9791917536", ship: "Ms Training Ship 1", role: "Deck Rating" },
    { sno: "7", seafer: "Ramachandran Anath | ramacha@gmail.com | 9791917536", ship: "Ms Training Ship 1", role: "Deck Rating" },

  ];

  const headers = [
    "S.No",
    "Seafarer Info",
    "Ship Name/Type",
    "Role",
    "Documents",
    "Credentials",
    "Password",
    "Status",
    "Actions",
  ];
  const handleChangeFile=(e,rowIndex)=>{
    const selectFile=e.target.files[0];
    setFiles((prev)=>({...prev,[rowIndex]:selectFile}))
  }
  const handleChange=()=>{
    setDialogue(true);
  }

  return (
    <><Box
      sx={{
        width: isMobile ? "100%" : "fit-content",
        height: "fit-content",
        p: 2,
        backgroundColor: "#8fbdf9ff",
        overflowX: isMobile ? "auto" : "visible",
      }}
    >
      <Typography variant="h6" fontWeight="600" mb={2} textAlign="left">
        Seafarer Information
        <Button sx={{ ml: 2 }}>Add</Button>
        <Button sx={{ ml: 1 }}>Bulk Upload</Button>
      </Typography>

      <Paper
        sx={{
          mb: 2,
          p: 1,
          display: "flex",
          alignItems: "center",
          borderRadius: "8px",
          border: "1px solid #f48787ff",
        }}
      >
        <IconButton>
          <Search />
        </IconButton>
        <InputBase
          sx={{ ml: 1, flex: 1 }}
          placeholder="Search or filter..."
          inputProps={{ "aria-label": "search" }} />
      </Paper>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: "10px",
          backgroundColor: "#8fbdf9ff",
          maxWidth: isMobile ? "100%" : "fit-content",
          overflowX: isMobile ? "auto" : "visible",
        }}
      >
        <Table size="small" sx={{ borderSpacing: "0px 14px", borderCollapse: "separate" }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#baa9a9ff", }}>
              {headers.map((header, idx) => (
                <TableCell key={idx} sx={{ fontWeight: 600, minWidth: isMobile ? 120 : "auto" }}>
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {val.map((row, index) => (
              <TableRow key={index} sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell>{row.sno}</TableCell>
                <TableCell sx={{ minWidth: 5 }}>{row.seafer}</TableCell>
                <TableCell>{row.ship}</TableCell>
                <TableCell>{row.role}</TableCell>
                <TableCell>
                  <input type="file" style={{ display: "none" }} id={`file-upload-${index}`} onChange={(e) => { handleChangeFile(e, index); } } />
                  <label htmlFor={`file-upload-${index}`}>
                    <IconButton color={files[index] ? "success" : "primary"} component="span">
                      <AttachFile />
                    </IconButton>
                  </label>
                  {files[index] && (<span style={{ marginLeft: "8px" }}>{files[index].name}</span>)}

                </TableCell>
                <TableCell>

                  <IconButton color="secondary">
                    <RemoveRedEyeOutlined />
                  </IconButton>
                </TableCell>
                <TableCell>
                  <IconButton color="warning">
                    <Password />
                  </IconButton>
                </TableCell>
                <TableCell>


                  <IconButton color="info">

                    <LoopRounded />
                  </IconButton>
                </TableCell>
                <TableCell>
                  <IconButton color="success">
                    <Edit />
                  </IconButton>
                  <IconButton color="error">
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box><Box>
              <Pagination count={10}/>
      </Box></>
  );
}

export default MyBoard;
