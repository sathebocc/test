import { createTheme } from '@mui/material/styles';
import '@fontsource/poppins'; // Import Poppins font
import '@fontsource/roboto';  // Import Roboto font
import '@fontsource/inter';   // Import Inter font

const theme = createTheme({
  typography: {
    fontFamily: [
      'Inter',
    ].join(','),
    heading: {
      fontSize: '18px',
      fontWeight: 600,
      margin: '0 0 16px 0', // margin-bottom: 16px
      padding: '8px 0', // padding-top: 8px, padding-bottom: 8px
      lineHeight: '20px',
    },
    h14: {
      fontSize: '14px',
      fontWeight: 700,
      margin: '0 0 12px 0', // margin-bottom: 12px
      padding: '6px 0', // padding-top: 6px, padding-bottom: 6px
      lineHeight: '20px',
    },
    content1: {
      fontSize: '16px',
      fontWeight: 400,
      margin: '0 0 16px 0', // margin-bottom: 16px
      padding: '8px 0', // padding-top: 8px, padding-bottom: 8px
      lineHeight: '20px',
    },
    c14: {
      fontSize: '14px',
      fontWeight: 400,
      margin: '0 0 12px 0', // margin-bottom: 12px
      padding: '6px 0', // padding-top: 6px, padding-bottom: 6px
      lineHeight: '20px',
    },
  },
});

export default theme;
