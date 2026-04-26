import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { ThemeProvider } from '@emotion/react';
import theme from './Theme';

const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
  >
    •
  </Box>
);

export default function BasicCard({ title, value }) {
  return (
    <ThemeProvider theme ={theme} >
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Typography style={{ fontSize: '14px', fontWeight : 500 }} color="text.secondary" gutterBottom>
          {title}
        </Typography>
        <Typography style={{ fontSize: '16px', fontWeight : 700 }} component="div">
          {value}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
    </ThemeProvider>
  );
}
