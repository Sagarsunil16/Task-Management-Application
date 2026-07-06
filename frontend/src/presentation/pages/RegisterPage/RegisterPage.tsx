import React, { useState } from "react";
import type { RegisterPageProps } from "./RegisterPageProps";
import { FormBox, FooterText, StyledLink } from "./RegisterPage.styled";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { TextField } from "@mui/material";
import { CustomButton } from "@/presentation/components/atoms/CustomButton/CustomButton";
import { AuthLayout } from "@/presentation/templates/AuthLayout/AuthLayout";
import AuthRepository from "@/infrastructure/repositories/auth/AuthRepository";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/application/auth/authSlice";
import type { AppDispatch } from "@/application/store";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import type RegisterRequestDto from "@/infrastructure/repositories/auth/dtos/RegisterRequestDto";
import type { AxiosError } from "axios";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

export const RegisterPage: React.FC<RegisterPageProps> = () => {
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

  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterRequestDto) => {
    setIsLoading(true);
    try {
      const response = await AuthRepository.register(data);
      dispatch(
        setCredentials({
          user: response.user,
          accessToken: response.accessToken,
        })
      );
      toast.success("Registration successful! Welcome aboard.");
      navigate("/dashboard");
    } catch (error) {
      const err = error as AxiosError<{ errorMessage: string }>;
      toast.error(
        err.response?.data?.errorMessage || "Registration failed. Please try again."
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
      <FormBox onSubmit={handleSubmit(onSubmit)}>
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

        <FooterText variant="body2">
          Already have an account?{" "}
          <StyledLink to="/login">Login here</StyledLink>
        </FooterText>
      </FormBox>
    </AuthLayout>
  );
};
