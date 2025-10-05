import { phoneNumberCodes } from "@/lib/phone-number";
import { z } from "zod";

export const LoginFormRequestSchema = z.object({
  email: z
    .string()
    .min(1, {
      message: "Email is required",
    })
    .email(),
  password: z.string().min(1, {
    message: "Password is required",
  }),
});

export const LoginFormResponseSchema = z.object({
  data: z.object({
    access_token: z.string(),
    refresh_token: z.string(),
    expires_at: z.string(),
    issued_at: z.string(),
  }),
});

export type ILoginFormRequest = z.infer<typeof LoginFormRequestSchema>;
export type ILoginFormResponse = z.infer<typeof LoginFormResponseSchema>;

export const RefreshTokenResponseSchema = z.object({
  data: z.object({
    access_token: z.string(),
    refresh_token: z.string(),
    expires_at: z.string(),
    issued_at: z.string(),
  }),
});

export type IRefreshTokenResponse = z.infer<typeof RefreshTokenResponseSchema>;

export const RegisterAccountSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  confirm_password: z.string(),
});

export type IRegisterAccount = z.infer<typeof RegisterAccountSchema>;

export const RegisterProfileSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  gender: z.string(),
  dob: z.string(),
  country: z.string(),
  phone_country_code: z.enum(phoneNumberCodes),
  phone_number: z.string(),
});

export type IRegisterProfile = z.infer<typeof RegisterProfileSchema>;

export interface RegisterRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  gender: string;
  dob: string;
  country: string;
  phone_country_code: string;
  phone_number: string;
  interests: string[];
  preferences: {
    SELECTED_COUNTRY?: string;
  };
}

export interface RegisterResponse {
  data: {
    token: string;
  };
}

export interface CheckVerificationResponse {
  data: {
    status: boolean;
  };
}

export const ChangePasswordSchema = z.object({
  confirm_password: z.string(),
  current_password: z.string(),
  new_password: z.string(),
});

export type IChangePassword = z.infer<typeof ChangePasswordSchema>;

export interface IForgotPassword {
  email: string;
}

export interface resetPassword {
  token: string;
  password: string;
  confirm_password: string;
}

export interface LoginV2Request {
  email: string;
  password: string;
  browser_id: string;
  guest_email: string;
}

export const ValidateSSOSchema = z.object({
  data: z.object({
    login_response: z.object({
      access_token: z.string(),
      refresh_token: z.string(),
      expires_at: z.string(),
      issued_at: z.string(),
    }),
  }),
});

export type IValidateSSOSchema = z.infer<typeof ValidateSSOSchema>;

export interface RegisterRequestSchema {
  email: string;
  password: string;
  first_name: string;
}

export interface CreateCredentialRequest {
  email: string;
  expired_in: string;
  type: string;
  user_id: string;
  username: string;
}

export interface RegisterResponseSchema {
  data: {
    token: string;
    id: string;
  };
}

export interface validateCredentialResponse {
  data: {
    is_valid: boolean;
    login_response: {
      access_token: string;
      refresh_token: string;
      expires_at: string;
      issued_at: string;
    };
  };
}

export interface CreateCredentialResponse {
  data: {
    credential_id: string;
  };
}
