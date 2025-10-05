import { allPhoneNumberCodes } from "@/lib/phone-number";
import { z } from "zod";

export const UserPreferencesSchema = z.object({
  SELECTED_COUNTRY: z.string(),
  SELECTED_CURRENCY: z.string(),
  SELECTED_LANGUAGE: z.string(),
  SELECTED_PHONE_COUNTRY_CODE: z.string(),
});

export type IUserPreferences = z.infer<typeof UserPreferencesSchema>;

export const UserGetProfileResponseSchema = z.object({
  data: z.object({
    id: z.string(),
    email: z.string(),
    first_name: z.string(),
    last_name: z.string(),
    phone: z.string(),
    profile_picture: z.string().nullable(),
    dob: z.string(),
    gender: z.string(),
    verified: z.boolean(),
    created_at: z.string(),
    interests: z.array(z.string()),
    phone_country_code: z.string(),
    preferences: UserPreferencesSchema,
  }),
});

export type IUserGetProfileResponse = z.infer<typeof UserGetProfileResponseSchema>;

export const UserGetMembershipResponseSchema = z.object({
  data: z.object({
    user_id: z.string(),
    membership_id: z.string(),
    membership_name: z.string(),
    order_id: z.string(),
    created_by: z.string(),
    started_at: z.string().nullable(),
    ended_at: z.string().nullable(),
    additional_permissions: z.array(
      z.object({
        permission: z.string(),
        type: z.string(),
        value: z.string(),
      }),
    ),
    permissions: z.array(
      z.object({
        permission: z.string(),
        type: z.string(),
        value: z.string(),
      }),
    ),
    permission_usages: z.array(
      z.object({
        permission: z.string(),
        type: z.string(),
        value: z.string(),
      }),
    ),
    workspace_entitlement: z.object({
      shop: z
        .object({
          discount_percentage: z.number(),
        })
        .optional(),
      care: z
        .object({
          co_payment_percentage: z.number(),
          max_free_calls: z.number(),
          current_usage_max_free_calls: z.number(),
        })
        .optional(),
      workspace_id: z.string(),
    }),
  }),
});

export type IUserGetMembershipResponse = z.infer<typeof UserGetMembershipResponseSchema>;

export const UserPostMembershipCancellationRequestSchema = z.object({
  subscription_id: z.string(),
  reasons: z.string(),
  feedback: z.string(),
});

export const UserPostMembershipCancellationResponseSchema = z.object({
  data: z.object({
    subscription_id: z.string(),
    reasons: z.string(),
    feedback: z.string(),
  }),
});

export type IUserPostMembershipCancellationRequest = z.infer<typeof UserPostMembershipCancellationRequestSchema>;
export type IUserPostMembershipCancellationResponse = z.infer<typeof UserPostMembershipCancellationResponseSchema>;

export const UserPostCorporateClaimRequestSchema = z.object({
  email: z.string().email(),
});

export const UserPostCorporateClaimResponseSchema = z.object({
  data: z.object({
    credential_id: z.string(),
  }),
});

export type IUserPostCorporateClaimRequest = z.infer<typeof UserPostCorporateClaimRequestSchema>;
export type IUserPostCorporateClaimResponse = z.infer<typeof UserPostCorporateClaimResponseSchema>;

export const UserPostCorporateProveClaimRequestSchema = z.object({
  credential_id: z.string(),
  code: z.string(),
});

export const UserPostCorporateProveClaimResponseSchema = z.object({
  data: z.object({
    status: z.boolean(),
  }),
});

export type IUserPostCorporateProveClaimRequest = z.infer<typeof UserPostCorporateProveClaimRequestSchema>;
export type IUserPostCorporateProveClaimResponse = z.infer<typeof UserPostCorporateProveClaimResponseSchema>;

export const UserPostUpgradeToCorporateRequestSchema = z.object({
  credential_id: z.string(),
  code: z.string(),
});

export const UserPostUpgradeToCorporateResponseSchema = z.object({
  data: z.object({
    status: z.boolean(),
  }),
});

export type IUserPostUpgradeToCorporateRequest = z.infer<typeof UserPostUpgradeToCorporateRequestSchema>;
export type IUserPostUpgradeToCorporateResponse = z.infer<typeof UserPostUpgradeToCorporateResponseSchema>;

export const UserGetPausedMembershipResponseSchema = z.object({
  data: z.object({
    id: z.string(),
    user_id: z.string(),
    membership_name: z.string(),
    started_at: z.string(),
    ended_at: z.string(),
    paused_at: z.string(),
    is_active: z.boolean(),
  }),
});

export type IUserGetPausedMembershipResponseSchema = z.infer<typeof UserGetPausedMembershipResponseSchema>;

export const UserGetMembershipResumptionResponseSchema = z.object({
  data: z.object({
    is_automatic: z.boolean(),
  }),
});

export type IUserGetMembershipResumptionResponse = z.infer<typeof UserGetMembershipResumptionResponseSchema>;

export const UserSetMembershipPreferenceRequestSchema = z.object({
  is_automatic: z.boolean(),
});

export const UserSetMembershipPreferenceResponseSchema = z.object({
  data: z.object({
    status: z.string(),
  }),
});

export type IUserSetMembershipPreferenceRequest = z.infer<typeof UserSetMembershipPreferenceRequestSchema>;
export type IUserSetMembershipPreferenceResponse = z.infer<typeof UserSetMembershipPreferenceResponseSchema>;

export const UserPutResumePausedMembershipResponseSchema = z.object({
  data: z.object({
    status: z.boolean(),
  }),
});

export type IUserPutResumePausedMembershipResponseSchema = z.infer<typeof UserPutResumePausedMembershipResponseSchema>;

export interface Country {
  name: string;
  code: string;
  phone_code: string;
  is_geo_ip_match: boolean;
  currency: {
    code: string;
    name: string;
  };
}

export interface GetLanguageResponse {
  data: Record<string, string>;
}

export interface GetCountriesResponse {
  data: Country[];
}

export interface UserUpdateProfileRequest {
  dob: string | Date;
  first_name: string;
  gender: string;
  interests: string[];
  last_name: string;
  phone_country_code: string;
  phone_number: string;
  preferences: {
    SELECTED_COUNTRY?: string;
    SELECTED_CURRENCY?: string;
    SELECTED_LANGUAGE?: string;
  };
}

export const UserUpdatePersonalDetailsSchema = z.object({
  dob: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  // This implemented for user profile update form, as it's not required for account creation
  phone_country_code: z
    .enum(allPhoneNumberCodes as [string, ...string[]])
    .optional()
    .or(z.literal("")),
  phone_number: z.string(),
  gender: z.string(),
  email: z.string().email(),
  country: z.string(),
});

export type IUserUpdatePersonalDetailsSchema = z.infer<typeof UserUpdatePersonalDetailsSchema>;

export const UserUpdatePreferencesSchema = z.object({
  currency: z.string().optional(),
  language: z.string().optional(),
});

export type IUserUpdatePreferencesSchema = z.infer<typeof UserUpdatePreferencesSchema>;

export const RegisterPasswordSchema = z.object({
  password: z.string(),
  confirm_password: z.string(),
});

export type IRegisterPasswordSchema = z.infer<typeof RegisterPasswordSchema>;
