import React, { useState } from "react";
import type { LoginPageProps } from "./LoginPageProps";
import { 
  FormBox, 
  FooterText, 
  StyledLink, 
  InputGroup, 
  InputLabel, 
  InputWrapper, 
  IconContainer, 
  ActionIconContainer, 
  CustomInputBase, 
  SubmitButton
} from "./LoginPage.styled";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { AuthLayout } from "@/presentation/templates/AuthLayout/AuthLayout";
import AuthRepository from "@/infrastructure/repositories/auth/AuthRepository";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/application/auth/authSlice";
import type { AppDispatch } from "@/application/store";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import type LoginRequestDto from "@/infrastructure/repositories/auth/dtos/LoginRequestDto";
import type { AxiosError } from "axios";
import Email from "@mui/icons-material/Email";
import Lock from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import ArrowForward from "@mui/icons-material/ArrowForward";
import { CircularProgress, Box, Typography } from "@mui/material";

const schema: yup.ObjectSchema<LoginRequestDto> = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

export const LoginPage: React.FC<LoginPageProps> = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequestDto>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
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
      toast.error(err.response?.data?.errorMessage || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your professional workspace."
    >
      <FormBox onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <InputGroup>
              <InputLabel htmlFor="email">Work Email</InputLabel>
              <InputWrapper className="custom-input-wrapper">
                <IconContainer className="input-icon">
                  <Email sx={{ fontSize: 20 }} />
                </IconContainer>
                <CustomInputBase
                  {...field}
                  id="email"
                  type="email"
                  placeholder="alexander@mayfair.com"
                  className={`custom-input ${errors.email ? 'has-error' : ''}`}
                />
              </InputWrapper>
              {errors.email && <Typography variant="caption" color="error">{errors.email.message}</Typography>}
            </InputGroup>
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <InputGroup>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <InputLabel htmlFor="password">Password</InputLabel>
              </Box>
              <InputWrapper className="custom-input-wrapper">
                <IconContainer className="input-icon">
                  <Lock sx={{ fontSize: 20 }} />
                </IconContainer>
                <CustomInputBase
                  {...field}
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className={`custom-input ${errors.password ? 'has-error' : ''}`}
                  style={{ paddingRight: "48px" }}
                />
                <ActionIconContainer type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <VisibilityOff sx={{ fontSize: 20 }} /> : <Visibility sx={{ fontSize: 20 }} />}
                </ActionIconContainer>
              </InputWrapper>
              {errors.password && <Typography variant="caption" color="error">{errors.password.message}</Typography>}
            </InputGroup>
          )}
        />

        <SubmitButton type="submit" disabled={isLoading}>
          {isLoading ? <CircularProgress size={24} color="inherit" /> : (
            <>
              Sign In to Workspace
              <ArrowForward sx={{ fontSize: 20 }} />
            </>
          )}
        </SubmitButton>
      </FormBox>

      <Box sx={{ mt: 3, p: 2, borderRadius: '8px', bgcolor: 'var(--bg-surface-low)', border: '1px solid var(--border-variant-soft)', textAlign: 'center' }}>
        <Typography sx={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', mb: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Demo Account
        </Typography>
        <Typography sx={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>
          sagar@gmail.com &bull; Sagar123#
        </Typography>
      </Box>

      <FooterText>
        Don't have an account? <StyledLink to="/register">Create one here</StyledLink>
      </FooterText>
    </AuthLayout>
  );
};
