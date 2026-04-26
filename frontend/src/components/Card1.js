import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { ThemeProvider } from '@emotion/react';
import theme from './Theme';

export default function Card1({ items, widthGiven }) {
  return (
    <ThemeProvider theme={theme}>
      <Card sx={{ minWidth: widthGiven }}>
 
        <CardContent>
          {items.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 1,
                flexWrap: 'nowrap',
              }}
            >
              <Typography
                style={{
                  fontSize: '14px',
                  fontWeight: 500,
                  flexBasis: '40%', // Fixed width or percentage for titles
                  textAlign: 'left', // Align text to the left
                  overflow: 'hidden', // Ensure text does not overflow
                  whiteSpace: 'nowrap', // Prevent text wrapping
                  textOverflow: 'ellipsis', // Add ellipsis for overflow
                }}
                color="text.secondary"
                gutterBottom
              >
                {item.title}
              </Typography>
              <Typography
                style={{
                  fontSize: '14px',
                  fontWeight: 700,
                  flexBasis: '60%', // Rest of the space for values
                  textAlign: 'right', // Align text to the right
                }}
                component="div"
              >
                {item.value}
              </Typography>
            </Box>
          ))}
        </CardContent>
        <CardActions>
          {/* <Button size="small">Learn More</Button> */}
        </CardActions>
      </Card>
    </ThemeProvider>
  );
}
