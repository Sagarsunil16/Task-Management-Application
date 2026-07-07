import React from "react";
import type { SettingsPageProps } from "./SettingsPageProps";
import { 
  PageContainer, 
  PageHeader, 
  PageTitle, 
  SettingsSection,
  SettingsForm,
  SectionTitle,
  FormGroup,
  Label,
  InputField,
  PrimaryButton,
  ErrorText
} from "./SettingsPage.styled";
import { Box, Typography, Switch, Avatar, Button, CircularProgress, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import type { RootState } from "@/application/store";
import { updateUser, logout } from "@/application/auth/authSlice";
import { useGetTheme } from "@/presentation/theme/ThemeContext";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast from "react-hot-toast";
import AuthRepository from "@/infrastructure/repositories/auth/AuthRepository";
import type ChangePasswordRequestDto from "@/infrastructure/repositories/auth/dtos/ChangePasswordRequestDto";
import type { AxiosError } from "axios";

const passwordSchema = yup.object().shape({
  currentPassword: yup.string().required("Current password is required"),
  newPassword: yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("New password is required"),
  confirmPassword: yup.string()
    .oneOf([yup.ref('newPassword')], "Passwords must match")
    .required("Confirm password is required"),
});

const getErrorMessage = (error: unknown, fallback: string): string => {
  const axiosError = error as AxiosError<{ errorMessage?: string; message?: string }>;
  return axiosError.response?.data?.errorMessage ?? axiosError.response?.data?.message ?? fallback;
};

export const SettingsPage: React.FC<SettingsPageProps> = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const { mode, toggleTheme } = useGetTheme();
  
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { register: registerPassword, handleSubmit: handleSubmitPassword, reset: resetPassword, formState: { errors: passwordErrors, isSubmitting: isSubmittingPassword } } = useForm<ChangePasswordRequestDto>({
    resolver: yupResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const { register: registerProfile, handleSubmit: handleSubmitProfile, formState: { isSubmitting: isSubmittingProfile } } = useForm<{name: string}>({
    defaultValues: { name: user?.name || "" }
  });

  const onSubmitProfile = async (data: {name: string}) => {
    try {
      const updatedUser = await AuthRepository.updateProfile(data.name);
      dispatch(updateUser(updatedUser));
      toast.success("Profile updated successfully!");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Failed to update profile"));
    }
  };

  const onSubmitPassword = async (data: ChangePasswordRequestDto) => {
    try {
      await AuthRepository.changePassword(data);
      toast.success("Password changed successfully!");
      resetPassword();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Failed to change password"));
    }
  };

  const handleDeleteAccount = async () => {
    try {
      setIsDeleting(true);
      await AuthRepository.deleteAccount();
      toast.success("Account deleted successfully.");
      dispatch(logout());
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Failed to delete account"));
      setIsDeleting(false);
      setIsDeleteDialogOpen(false);
    }
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Settings</PageTitle>
      </PageHeader>

      <Box sx={{ flex: 1, overflowY: "auto", px: { xs: 2, md: 3 }, pb: 4, maxWidth: "800px", width: "100%", margin: "0 auto" }}>
        
        <SettingsForm onSubmit={handleSubmitProfile(onSubmitProfile)}>
          <SectionTitle>Profile Information</SectionTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 2 }}>
            <Avatar sx={{ width: 80, height: 80, bgcolor: '#003d9b', fontSize: '32px' }}>
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </Avatar>
          </Box>
          <FormGroup>
            <Label htmlFor="profile-name">Full Name</Label>
            <InputField id="profile-name" {...registerProfile("name")} placeholder="Your full name" />
          </FormGroup>
          <FormGroup>
            <Label htmlFor="profile-email">Email Address</Label>
            <InputField id="profile-email" defaultValue={user?.email || ""} disabled placeholder="Your email address" sx={{ opacity: 0.7, cursor: "not-allowed" }} />
          </FormGroup>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
             <PrimaryButton type="submit" variant="contained" disabled={isSubmittingProfile}>
               {isSubmittingProfile ? <CircularProgress size={24} color="inherit" /> : "Save Changes"}
             </PrimaryButton>
          </Box>
        </SettingsForm>

        <SettingsSection>
          <SectionTitle>Preferences</SectionTitle>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography sx={{ fontWeight: 600, color: "var(--text-primary)", fontSize: "15px" }}>Dark Mode</Typography>
                <Typography sx={{ fontSize: "13px", color: "var(--text-secondary)", mt: 0.5 }}>Toggle dark mode appearance</Typography>
              </Box>
              <Switch color="primary" checked={mode === "dark"} onChange={toggleTheme} />
            </Box>
          </Box>
        </SettingsSection>

        <SettingsForm onSubmit={handleSubmitPassword(onSubmitPassword)}>
          <SectionTitle>Change Password</SectionTitle>
          <FormGroup>
            <Label htmlFor="current-password">Current Password</Label>
            <InputField 
              id="current-password"
              type="password"
              placeholder="Enter current password" 
              {...registerPassword("currentPassword")}
              hasError={!!passwordErrors.currentPassword}
            />
            {passwordErrors.currentPassword && <ErrorText>{passwordErrors.currentPassword.message}</ErrorText>}
          </FormGroup>
          <FormGroup>
            <Label htmlFor="new-password">New Password</Label>
            <InputField 
              id="new-password"
              type="password"
              placeholder="Enter new password" 
              {...registerPassword("newPassword")}
              hasError={!!passwordErrors.newPassword}
            />
            {passwordErrors.newPassword && <ErrorText>{passwordErrors.newPassword.message}</ErrorText>}
          </FormGroup>
          <FormGroup>
            <Label htmlFor="confirm-password">Confirm New Password</Label>
            <InputField 
              id="confirm-password"
              type="password"
              placeholder="Confirm new password" 
              {...registerPassword("confirmPassword")}
              hasError={!!passwordErrors.confirmPassword}
            />
            {passwordErrors.confirmPassword && <ErrorText>{passwordErrors.confirmPassword.message}</ErrorText>}
          </FormGroup>
          <Box sx={{ display: 'flex', justifyContent: 'flex-start', mt: 2 }}>
             <PrimaryButton type="submit" variant="contained" disabled={isSubmittingPassword}>
               {isSubmittingPassword ? <CircularProgress size={24} color="inherit" /> : "Update Password"}
             </PrimaryButton>
          </Box>
        </SettingsForm>

        <SettingsSection sx={{ borderColor: 'rgba(211, 47, 47, 0.3)' }}>
          <SectionTitle sx={{ color: '#d32f2f', borderBottomColor: 'rgba(211, 47, 47, 0.2)' }}>Danger Zone</SectionTitle>
          <Typography sx={{ fontSize: "14px", color: "#434654", mb: 2 }}>
            Once you delete your account, there is no going back. Please be certain.
          </Typography>
          <Button 
            variant="outlined" 
            color="error" 
            sx={{ alignSelf: 'flex-start', textTransform: 'none', fontWeight: 600, borderRadius: '8px' }}
            onClick={() => setIsDeleteDialogOpen(true)}
          >
            Delete Account
          </Button>
        </SettingsSection>

      </Box>

      {/* Delete Account Confirmation Dialog */}
      <Dialog
        open={isDeleteDialogOpen}
        onClose={() => {
          if (!isDeleting) {
            setIsDeleteDialogOpen(false);
          }
        }}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        slotProps={{
          paper: {
            sx: {
            backgroundColor: 'var(--bg-paper)',
            color: 'var(--text-primary)',
            borderRadius: '12px',
            boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.1)',
            padding: '8px'
            }
          }
        }}
      >
        <DialogTitle id="alert-dialog-title" sx={{ color: '#d32f2f', fontWeight: 600 }}>
          {"Delete Account?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description" sx={{ color: 'var(--text-secondary)' }}>
            This action cannot be undone. This will permanently delete your account, your profile, and all your created tasks from our servers.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ padding: '16px 24px' }}>
          <Button onClick={() => setIsDeleteDialogOpen(false)} color="inherit" disabled={isDeleting} sx={{ textTransform: 'none', fontWeight: 600 }}>
            Cancel
          </Button>
          <Button onClick={handleDeleteAccount} color="error" variant="contained" disabled={isDeleting} sx={{ textTransform: 'none', fontWeight: 600, borderRadius: '8px' }}>
            {isDeleting ? <CircularProgress size={24} color="inherit" /> : "Delete Permanently"}
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};
