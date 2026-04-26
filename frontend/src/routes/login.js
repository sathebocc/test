import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  Stack
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logo from '../assets/LOGO.jpg';

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/auth/login/",
        { username, password },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      const { access, refresh } = res.data;
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      localStorage.setItem('username', username);

      nav("/", { replace: true });
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      alert("Invalid username or password");
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      width="100%"
      mt={-20}  // 👈 add this — pushes content upward (increase or decrease as needed)

    >
      <Stack spacing={2} width="100%" maxWidth="400px" px={2}>

        <img src={logo} alt="MyApp Logo" width="120" />

        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
          Login
        </Typography>

        <TextField
          label="Username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          fullWidth
        />

        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 }}
          onClick={handleLogin}
        >
          Login
        </Button>

      </Stack>
    </Box>
  );  // ✅ return closes here
};    // ✅ component closes here

export default Login; // ✅ export is outside the component