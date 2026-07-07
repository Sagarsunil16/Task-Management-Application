import React, { useState } from "react";
import type { RegisterPageProps } from "./RegisterPageProps";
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
} from "./RegisterPage.styled";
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
import type RegisterRequestDto from "@/infrastructure/repositories/auth/dtos/RegisterRequestDto";
import type { AxiosError } from "axios";
import Person from "@mui/icons-material/Person";
import Email from "@mui/icons-material/Email";
import Lock from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import ArrowForward from "@mui/icons-material/ArrowForward";
import { CircularProgress, Box, Checkbox, Typography } from "@mui/material";

const schema: yup.ObjectSchema<RegisterRequestDto> = yup.object({
  name: yup.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name must not exceed 50 characters").required("Name is required"),
  email: yup.string().trim().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .test("not-blank", "Password cannot be empty or spaces only", (value) => !!value?.trim())
    .min(6, "Password must be at least 6 characters"),
  terms: yup.boolean().oneOf([true], "You must accept the terms").required(),
});

export const RegisterPage: React.FC<RegisterPageProps> = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterRequestDto>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      name: "",
      email: "",
      password: "",
      terms: false,
    },
  });

  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterRequestDto) => {
    setIsLoading(true);
    try {
      const response = await AuthRepository.register({
        ...data,
        name: data.name.trim(),
        email: data.email.trim(),
      });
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
      title="Create your account"
      subtitle="Secure your professional workspace today."
    >
      <FormBox onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <InputGroup>
              <InputLabel htmlFor="name">Full Name</InputLabel>
              <InputWrapper className="custom-input-wrapper">
                <IconContainer className="input-icon">
                  <Person sx={{ fontSize: 20 }} />
                </IconContainer>
                <CustomInputBase
                  {...field}
                  id="name"
                  type="text"
                  placeholder="Alexander Hamilton"
                  className={`custom-input ${errors.name ? 'has-error' : ''}`}
                />
              </InputWrapper>
              {errors.name && <Typography variant="caption" color="error">{errors.name.message}</Typography>}
            </InputGroup>
          )}
        />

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
              <InputLabel htmlFor="password">Password</InputLabel>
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

        <Controller
          name="terms"
          control={control}
          render={({ field }) => (
            <Box>
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, py: 1 }}>
                <Checkbox
                  {...field}
                  checked={field.value}
                  id="terms"
                  sx={{ p: 0, color: "var(--border-variant)", "&.Mui-checked": { color: "var(--text-primary)" } }}
                />
                <Typography sx={{ fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.2 }}>
                  I accept the <a href="#" style={{ color: "var(--text-primary)", fontWeight: 600, textDecoration: "none" }}>Terms of Service</a> and <a href="#" style={{ color: "var(--text-primary)", fontWeight: 600, textDecoration: "none" }}>Privacy Policy</a>.
                </Typography>
              </Box>
              {errors.terms && <Typography variant="caption" color="error">{errors.terms.message}</Typography>}
            </Box>
          )}
        />

        <SubmitButton type="submit" disabled={isLoading}>
          {isLoading ? <CircularProgress size={24} color="inherit" /> : (
            <>
              Create Enterprise Account
              <ArrowForward sx={{ fontSize: 20 }} />
            </>
          )}
        </SubmitButton>
      </FormBox>

      <FooterText>
        Already have an account? <StyledLink to="/login">Sign in instead</StyledLink>
      </FooterText>
    </AuthLayout>
  );
};
