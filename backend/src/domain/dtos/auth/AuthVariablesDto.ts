export interface RegisterVariablesDto {
  name?: string;
  email?: string;
  password?: string;
}

export interface LoginVariablesDto {
  email?: string;
  password?: string;
}

export interface ChangePasswordVariablesDto {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export interface UpdateProfileVariablesDto {
  name?: string;
}
