import React from "react";
import {
  Delete,
  Edit,
  ImportContactsRounded,
  Password,
  RemoveRedEyeOutlined,
  LoopRounded,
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
} from "@mui/material";

function MyBoard() {
  const val = [
    {
      sno: "1",
      seafer: "K R ashwathy | ash@gmail.com | 9791917536",
      ship: "Ms Training Ship 1",
      role: "Deck Rating",
    },
    {
      sno: "2",
      seafer: "Michael | mick@gmail.com | 9775647536",
      ship: "Ms Training Ship 1",
      role: "Deck Rating",
    },
    {
      sno: "3",
      seafer: "Ramachandran Anath | ramacha@gmail.com | 9791917536",
      ship: "Ms Training Ship 1",
      role: "Deck Rating",
    },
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

  return (
    <Box sx={{ p: 2 }}>
      {/* Title */}
      <Typography variant="h6" fontWeight="600" mb={2}>
        Seafarer Information
      </Typography>

      {/* Search bar */}
      <Paper
        sx={{
          mb: 2,
          p: 1,
          display: "flex",
          alignItems: "center",
          borderRadius: "8px",
          border: "1px solid #ddd",
        }}
      >
        <InputBase sx={{ ml: 1, flex: 1 }} placeholder="Search or filter..." />
      </Paper>

      {/* Table */}
      <TableContainer
        component={Paper}
        elevation={2}
        sx={{
          borderRadius: "10px",
          overflowX: "auto", // ✅ allows scroll on mobile
        }}
      >
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              {headers.map((header, idx) => (
                <TableCell key={idx} sx={{ fontWeight: 600 }}>
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {val.map((row, index) => (
              <TableRow key={index} hover>
                <TableCell>{row.sno}</TableCell>
                <TableCell>{row.seafer}</TableCell>
                <TableCell>{row.ship}</TableCell>
                <TableCell>{row.role}</TableCell>

                {/* Icons */}
                <TableCell>
                  <IconButton color="primary">
                    <ImportContactsRounded />
                  </IconButton>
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
    </Box>
  );
}

export default MyBoard;
