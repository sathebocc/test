import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
} from "@mui/material";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const { registerUser } = useAuth();
  const nav = useNavigate();

  const handleLogin = async () => {
    await registerUser(username, email, password, passwordConfirm);
  };

  const handleNavigate = () => {
    nav("/login");
  };

  return (
    <Box
      sx={{
        minHeight: "500px",
        width: "70%",
        maxWidth: "400px",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <Typography
        sx={{
          mb: 2,
          color: "gray",
          fontSize: "44px",
          fontWeight: "bold",
        }}
      >
        Register
      </Typography>

      <TextField
        label="Username"
        fullWidth
        margin="normal"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Your username here"
      />

      <TextField
        label="Email"
        type="email"
        fullWidth
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email here"
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Your password here"
      />

      <TextField
        label="Confirm Password"
        type="password"
        fullWidth
        margin="normal"
        value={passwordConfirm}
        onChange={(e) => setPasswordConfirm(e.target.value)}
        placeholder="Confirm password here"
      />

      <Button
        variant="contained"
        color="success"
        fullWidth
        sx={{ mt: 2, mb: 1 }}
        onClick={handleLogin}
      >
        Register
      </Button>

      <Typography
        onClick={handleNavigate}
        sx={{
          cursor: "pointer",
          color: "gray",
          fontSize: "14px",
        }}
      >
        Have an account? Sign in
      </Typography>
    </Box>
  );
};

export default Register;