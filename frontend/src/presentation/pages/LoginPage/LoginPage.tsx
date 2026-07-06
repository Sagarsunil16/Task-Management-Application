import React, { useState } from "react";
import type { LoginPageProps } from "./LoginPageProps";
import { FormBox, FooterText, StyledLink } from "./LoginPage.styled";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { TextField } from "@mui/material";
import { CustomButton } from "@/presentation/components/atoms/CustomButton/CustomButton";
import { AuthLayout } from "@/presentation/templates/AuthLayout/AuthLayout";
import AuthRepository from "@/infrastructure/repositories/auth/AuthRepository";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/application/auth/authSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import type LoginRequestDto from "@/infrastructure/repositories/auth/dtos/LoginRequestDto";
import type { AxiosError } from "axios";

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

export const LoginPage: React.FC<LoginPageProps> = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data: LoginRequestDto) => {
    setIsLoading(true);
    try {
      const response = await AuthRepository.login(data);
      dispatch(
        setCredentials({
          user: response.user,
          accessToken: response.accessToken,
        })
      );
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (error) {
      const err = error as AxiosError<{ errorMessage: string }>;
      toast.error(
        err.response?.data?.errorMessage || "Login failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue to Mayfair Tasks"
    >
      <FormBox onSubmit={handleSubmit(onSubmit)}>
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
          Sign In
        </CustomButton>

        <FooterText variant="body2">
          Don't have an account?{" "}
          <StyledLink to="/register">Register here</StyledLink>
        </FooterText>
      </FormBox>
    </AuthLayout>
  );
};
