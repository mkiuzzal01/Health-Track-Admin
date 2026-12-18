"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box,
  FormControlLabel,
  Checkbox,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import LoginIcon from "@mui/icons-material/Login";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [emailOrUserName, setEmailOrUserName] = useState("admin");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailOrUserName === "admin" && password === "123456") {
      setError("");
      try {
        router.replace("/overview");
      } catch (err) {
        console.error("Navigation error:", err);
      }
    } else {
      setError("Invalid username or password!");
    }
  };

  return (
    <section className="h-screen flex justify-center items-center">
      <div className="relative z-10 max-w-md w-full space-y-8">
        {/* Logo and Title */}
        <Typography className="text-center">
          <Link href="/">
            <h1 className="md:text-4xl text-xl font-bold">
              <span className="text-[#77B254] group-hover:text-[#5A8E3A]">
                Health
              </span>
              Track
            </h1>
          </Link>
          <p> Sign in to access your account</p>
        </Typography>

        {/* Login Card */}
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
              <TextField
                margin="normal"
                required
                fullWidth
                label="Admin username or email"
                autoComplete="username"
                autoFocus
                value={emailOrUserName}
                onChange={(e) => setEmailOrUserName(e.target.value)}
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                  },
                }}
              />

              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{
                  mb: 2,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                  },
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      value="remember"
                      color="primary"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                  }
                  label="Remember me"
                />
                <Link href="/forgot-password" className="text-red-400">
                  Forgot password?
                </Link>
              </Box>
              {error && (
                <Typography className="text-red-500 py-2">{error}</Typography>
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                startIcon={<LoginIcon />}
                sx={{
                  backgroundColor: "#77B254",
                  "&:hover": {
                    backgroundColor: "#5A8E3A",
                  },
                  borderRadius: "8px",
                  textTransform: "none",
                  padding: "12px",
                  fontSize: "1rem",
                  mb: 2,
                }}
              >
                Sign In
              </Button>
            </Box>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <Typography variant="body2" color="GrayText" align="center">
          For technical support, please contact:{" "}
          <Link href="mailto:support@hospital.com" className="text-[#77B254]">
            support@hospital.com
          </Link>
        </Typography>
      </div>
    </section>
  );
};

export default Page;
