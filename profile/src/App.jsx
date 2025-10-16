import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Board from './Board';

const theme = createTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Board />
    </ThemeProvider>
  );
}

export default App;
