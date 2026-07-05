import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { TextField, Box, Typography } from "@mui/material";
import { CustomButton } from "@/presentation/components/atoms/CustomButton/CustomButton";
import { AuthLayout } from "@/presentation/templates/AuthLayout/AuthLayout";
import AuthRepository from "@/infrastructure/repositories/auth/AuthRepository";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import type RegisterRequestDto from "@/infrastructure/repositories/auth/dtos/RegisterRequestDto";
import type { AxiosError } from "axios";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

export const RegisterPage: React.FC = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterRequestDto) => {
    setIsLoading(true);
    try {
      await AuthRepository.register(data);
      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join Mayfair Tasks to manage your workflow"
    >
      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Full Name"
              fullWidth
              margin="normal"
              error={!!errors.name}
              helperText={errors.name?.message}
            />
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email Address"
              fullWidth
              margin="normal"
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              error={!!errors.password}
              helperText={errors.password?.message}
            />
          )}
        />

        <CustomButton
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          size="large"
          isLoading={isLoading}
          sx={{ mt: 3, mb: 2 }}
        >
          Sign Up
        </CustomButton>

        <Typography variant="body2" align="center" color="text.secondary">
          Already have an account?{" "}
          <Link
            to="/login"
            style={{ color: "#6366F1", textDecoration: "none", fontWeight: 600 }}
          >
            Login here
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
};
