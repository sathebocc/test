import React from 'react';
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { Box } from "@mui/material";
import { ThemeProvider, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';
import theme from './components/Theme';

// ✅ Import your logo (make sure file exists in src/assets/)
import logo from './assets/LOGO.jpg';

const linkStyle = {
  textDecoration: 'none',
  color: 'inherit',
};

const textStyle = { fontSize: '14px', fontWeight: 500 };

const SidebarPro = () => (
  <ThemeProvider theme={theme}>
    <Box>

      {/* 🔥 Logo + Title Section */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          py: 2
        }}
      >
        <img
          src={logo}
          alt="MeterMill Logo"
          style={{
            width: '140px',
            marginBottom: '10px',
            borderRadius: '8px',
            objectFit: 'contain'
          }}
        />
        {/* <Typography variant="h6">
          MeterMill
        </Typography> */}
      </Box>

      <Sidebar>
        <Menu>
          <Typography></Typography>

          {/* <SubMenu label={<Typography style={textStyle}>Charts</Typography>}> */}
            {/* <MenuItem>
              <NavLink
                to="/auth-summary"
                style={linkStyle}
                activeClassName="active-link"
              >
                <Typography style={textStyle}>
                  Authorizations
                </Typography>
              </NavLink>
            </MenuItem> */}

            {/* <MenuItem>
              <NavLink to="/detail" style={linkStyle} activeClassName="active-link">
                <Typography style={textStyle}>Detail</Typography>
              </NavLink>
            </MenuItem>

            <MenuItem>
              <NavLink to="/" style={linkStyle} activeClassName="active-link">
                <Typography style={textStyle}>Home</Typography>
              </NavLink>
            </MenuItem>
          </SubMenu>

          <SubMenu label={<Typography style={textStyle}>Maps</Typography>}>
            <MenuItem>
              <NavLink to="/google-maps" style={linkStyle} activeClassName="active-link">
                <Typography style={textStyle}>Google maps</Typography>
              </NavLink>
            </MenuItem>

            <MenuItem>
              <NavLink to="/open-street-maps" style={linkStyle} activeClassName="active-link">
                <Typography style={textStyle}>Open street maps</Typography>
              </NavLink>
            </MenuItem>
          </SubMenu>

          <SubMenu label={<Typography style={textStyle}>Theme</Typography>}>
            <MenuItem>
              <NavLink to="/dark-theme" style={linkStyle} activeClassName="active-link">
                <Typography style={textStyle}>Dark</Typography>
              </NavLink>
            </MenuItem>

            <MenuItem>
              <NavLink to="/light-theme" style={linkStyle} activeClassName="active-link">
                <Typography style={textStyle}>Light</Typography>
              </NavLink>
            </MenuItem> */}
          {/* </SubMenu> */}

        </Menu>
      </Sidebar>

    </Box>
  </ThemeProvider>
);

export default SidebarPro;