export interface LoginRequest {
  username: string;
  password: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface AuthTokenResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  userId: string;
  email: string;
  roles: string[];
  permissions?: string[];
  dataScopes?: Record<string, string>;
}

export type LoginResponse = AuthTokenResponse;

export interface UserProfileResponse {
  id: string;
  username?: string | null;
  email: string;
  avatarUrl?: string | null;
  status: "ACTIVE" | "PENDING_ACTIVATION" | "LOCKED" | "DEACTIVATED";
  roles: string[];
  permissions?: string[];
  dataScopes?: Record<string, string>;
  lastLoginAt?: string | null;
  createdAt?: string | null;
}

export interface UpdateProfileRequest {
  username: string;
  avatarUrl?: string | null;
}

export interface ActivateAccountRequest {
  token: string;
  newPassword: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}
