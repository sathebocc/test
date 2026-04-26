// src/components/TopBar.jsx
import React, { useState , useEffect} from "react"; // 👈 import useState
import { useLocation, useNavigate } from "react-router-dom";
import { Button, Box, Typography, CircularProgress } from "@mui/material"; // 👈 import Typography, CircularProgress
import logo from './assets/LOGO.jpg';

const TopBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const username = localStorage.getItem('username');
  const [loggingOut, setLoggingOut] = useState(false); // 👈 add this


    // ✅ Reset spinner if component re-renders on login page
    useEffect(() => {
      if (location.pathname === '/login') {
        setLoggingOut(false);
      }
    }, [location.pathname]);


  const hideLogout = location.pathname === '/login' || location.pathname === '/register';

  const handleLogout = () => {
    const token = localStorage.getItem('access_token');

    if (!token) {
      navigate('/login');
      return;
    }

    setLoggingOut(true); // 👈 start loading

    fetch('http://127.0.0.1:8000/auth/logout/', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (res.ok) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          localStorage.removeItem('username');
          navigate('/login');
        } else {
          setLoggingOut(false); // 👈 stop loading on failure
          alert('Logout failed. Please try again.');
        }
      })
      .catch((err) => {
        console.error('Logout error:', err);
        setLoggingOut(false); // 👈 stop loading on error
        alert('Something went wrong during logout.');
      })
   .finally(() => {
        setLoggingOut(false); // ✅ Always reset, success or failure
      });
  };

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      px={2}
      py={1}
      sx={{ borderBottom: '1px solid #e0e0e0' }}
    >
      {/* Logo on the left */}
      <img src={logo} alt="MyApp Logo" width="120" />

      {!hideLogout && (
        <Box display="flex" alignItems="center" gap={2}>

          {/* 👇 Show "Logging out..." with spinner while logging out */}
          {loggingOut ? (
            <Box display="flex" alignItems="center" gap={1}>
              <CircularProgress size={16} color="error" />
              <Typography variant="body2" color="error">
                Logging out...
              </Typography>
            </Box>
          ) : (
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={handleLogout}
            >
              Logout
            </Button>
          )}

        </Box>
      )}
    </Box>
  );
};

export default TopBar;