export interface LoginDto {
  username: string;
  password?: string;
  role?: string;
}

export interface TokenLoginDto {
  token: string;
}

export interface ChangePasswordDto {
  userId: string;
  oldPassword?: string;
  newPassword: string;
  confirmPassword: string;
}
