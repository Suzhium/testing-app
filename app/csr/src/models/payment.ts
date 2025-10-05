import { z } from "zod";

import { MetadataPagination } from "./common";

export const PaymentGetConfigResponseSchema = z.object({
  data: z.object({
    publishable_key: z.string(),
    prices: z.array(
      z.object({
        id: z.string(),
        currency: z.string(),
        unit_amount: z.number(),
        nickname: z.string(),
        type: z.string(),
        product_id: z.string(),
        lookup_key: z.string(),
      }),
    ),
    free_trial_available: z.boolean(),
    free_trial_duration: z.number(),
    free_trial_expiry_reminder_days_before: z.number(),
    free_trial_ended_at: z.date().nullable(),
    free_trial_started_at: z.date().nullable(),
  }),
});

export type IPaymentGetConfigResponse = z.infer<typeof PaymentGetConfigResponseSchema>;

export const PaymentShopPolicyResponseSchema = z.object({
  data: z.object({
    country: z.string(),
    country_code: z.string(),
    currency: z.string(),
    shipping_fee_cents: z.number(),
    free_shipping_threshold_cents: z.number(),
    show_decimal: z.boolean(),
    thousand_separator: z.string(),
    appointment_price_cents: z.number(),
    non_cents: z.boolean(),
  }),
});

export type IPaymentShopPolicyResponse = z.infer<typeof PaymentShopPolicyResponseSchema>;

export const PaymentShopPoliciesResponseSchema = z.object({
  data: z.record(
    z.object({
      country: z.string(),
      country_code: z.string(),
      currency: z.string(),
      shipping_fee_cents: z.number(),
      free_shipping_threshold_cents: z.number(),
      show_decimal: z.boolean(),
      thousand_separator: z.string(),
      appointment_price_cents: z.number(),
      non_cents: z.boolean(),
    }),
  ),
});

export type IPaymentShopPoliciesResponse = z.infer<typeof PaymentShopPoliciesResponseSchema>;

export const PaymentCreateSubscriptionIntentRequestSchema = z.object({
  chosen_pillars: z.array(z.string()),
  price_id: z.string(),
  lookup_key: z.string(),
  coupon_id: z.string().optional(),
  payment_method_id: z.string().optional(),
  promotion_id: z.string().optional(),
  apply_free_trial: z.boolean().optional(),
});

export const PaymentCreateSubscriptionIntentResponseSchema = z.object({
  data: z.object({
    client_secret: z.string().nullable(),
    order_id: z.string(),
    subscription_id: z.string(),
  }),
});

export type IPaymentCreateSubscriptionIntentRequest = z.infer<typeof PaymentCreateSubscriptionIntentRequestSchema>;
export type IPaymentCreateSubscriptionIntentResponse = z.infer<typeof PaymentCreateSubscriptionIntentResponseSchema>;

export const PaymentCreatePaymentIntentRequestSchema = z.object({
  payment_method_id: z.string().nullable(),
  return_url: z.string(),
  email: z.string().optional(),
});

export const PaymentCreatePaymentIntentResponseSchema = z.object({
  data: z.object({
    client_secret: z.string().nullable(),
    order_id: z.string(),
    currency: z.string(),
    amount_cents: z.number(),
  }),
});

export type IPaymentCreatePaymentIntentRequest = z.infer<typeof PaymentCreatePaymentIntentRequestSchema>;
export type IPaymentCreatePaymentIntentResponse = z.infer<typeof PaymentCreatePaymentIntentResponseSchema>;

export const PaymentCreateAppointmentPaymentIntentRequestSchema = z.object({
  appointment_id: z.string(),
  currency: z.string(),
  payment_method_id: z.string().nullable(),
  return_url: z.string(),
  coupon_id: z.string().optional(),
  email: z.string().optional(),
});

export const PaymentCreateAppointmentPaymentIntentResponseSchema = z.object({
  data: z.object({
    client_secret: z.string().nullable(),
    order_id: z.string(),
    currency: z.string(),
    amount_cents: z.number(),
  }),
});

export type IPaymentCreateAppointmentPaymentIntentRequest = z.infer<typeof PaymentCreateAppointmentPaymentIntentRequestSchema>;
export type IPaymentCreateAppointmentPaymentIntentResponse = z.infer<typeof PaymentCreateAppointmentPaymentIntentResponseSchema>;

export const PaymentCreateTestPaymentIntentRequestSchema = z.object({
  product_id: z.string(),
  return_url: z.string(),
  coupon_id: z.string().optional(),
  email: z.string(),
  name: z.string(),
  phone_number: z.string(),
});

export const PaymentCreateTestPaymentIntentResponseSchema = z.object({
  data: z.object({
    client_secret: z.string().nullable(),
    order_id: z.string(),
    currency: z.string(),
    amount_cents: z.number(),
  }),
});

export type IPaymentCreateTestPaymentIntentRequest = z.infer<typeof PaymentCreateTestPaymentIntentRequestSchema>;
export type IPaymentCreateTestPaymentIntentResponse = z.infer<typeof PaymentCreateTestPaymentIntentResponseSchema>;

export const PaymentCheckAppointmentPriceResponseSchema = z.object({
  data: z.object({
    benefit_name: z.string(),
    currency: z.string(),
    amount_cents: z.number(),
  }),
});

export type IPaymentCheckAppointmentPriceResponse = z.infer<typeof PaymentCheckAppointmentPriceResponseSchema>;

export const PaymentCreatePaymentMethodIntentResponseSchema = z.object({
  data: z.object({
    client_secret: z.string(),
    setup_intent_id: z.string(),
  }),
});

export type IPaymentCreatePaymentMethodIntentResponse = z.infer<typeof PaymentCreatePaymentMethodIntentResponseSchema>;

export const PaymentGetPaymentMethodsResponseSchema = z.object({
  data: z.object({
    payment_methods: z.array(
      z.object({
        id: z.string(),
        brand: z.string(),
        last_digits: z.string(),
        exp_month: z.number(),
        exp_year: z.number(),
        country: z.string(),
        issuer: z.string(),
        funding: z.string(),
      }),
    ),
    total: z.number(),
  }),
});

export type IPaymentGetPaymentMethodsResponse = z.infer<typeof PaymentGetPaymentMethodsResponseSchema>;

export const PaymentGetSubscriptionsQuerySchema = z.object({
  status: z.string().optional(),
});

export const PaymentGetSubscriptionsResponseSchema = z.object({
  data: z.object({
    subscriptions: z.array(
      z.object({
        id: z.string(),
        start_date: z.string(),
        end_date: z.string(),
        cancel_date: z.string(),
        status: z.string(),
        invoice: z.string(),
        price_id: z.string(),
        lookup_key: z.string(),
        payment_method_id: z.string(),
        payment_method_brand: z.string(),
        payment_method_last_digits: z.string(),
        pause_collection: z.boolean().optional(),
      }),
    ),
    total: z.number(),
  }),
});

export type IPaymentGetSubscriptionsQuery = z.infer<typeof PaymentGetSubscriptionsQuerySchema>;
export type IPaymentGetSubscriptionsResponse = z.infer<typeof PaymentGetSubscriptionsResponseSchema>;

export const PaymentCancelSubscriptionResponseSchema = z.object({
  data: z.object({
    id: z.string(),
    start_date: z.string(),
    end_date: z.string(),
    cancel_date: z.string(),
    status: z.string(),
    invoice: z.string(),
    price_id: z.string(),
    lookup_key: z.string(),
  }),
});

export type IPaymentCancelSubscriptionResponse = z.infer<typeof PaymentCancelSubscriptionResponseSchema>;

export const PaymentSubscriptionPaymentMethodRequestSchema = z.object({
  payment_method_id: z.string(),
  subscription_id: z.string(),
});

export const PaymentSubscriptionPaymentMethodResponseSchema = z.object({
  data: z.object({
    id: z.string(),
    start_date: z.string(),
    end_date: z.string(),
    cancel_date: z.string(),
    status: z.string(),
    invoice: z.string(),
    price_id: z.string(),
    lookup_key: z.string(),
    payment_method_id: z.string(),
    payment_method_brand: z.string(),
    payment_method_last_digits: z.string(),
  }),
});

export type IPaymentUpdatePaymentMethodRequest = z.infer<typeof PaymentSubscriptionPaymentMethodRequestSchema>;
export type IPaymentUpdatePaymentMethodResponse = z.infer<typeof PaymentSubscriptionPaymentMethodResponseSchema>;

export const PaymentResumeSubscriptionResponseSchema = z.object({
  data: z.object({
    id: z.string(),
    start_date: z.string(),
    end_date: z.string(),
    cancel_date: z.string(),
    status: z.string(),
    invoice: z.string(),
    price_id: z.string(),
    lookup_key: z.string(),
  }),
});

export type IPaymentResumeSubscriptionResponse = z.infer<typeof PaymentResumeSubscriptionResponseSchema>;

export const ValidateSubscriptionCouponRequestSchema = z.object({
  price_id: z.string(),
  lookup_key: z.string(),
  coupon_id: z.string(),
});

export const ValidateSubscriptionCouponResponseSchema = z.object({
  data: z.object({
    coupon_id: z.string(),
    is_valid: z.boolean(),
    sub_total_price_currency: z.string(),
    sub_total_price_amount: z.number(),
    discount_price_currency: z.string(),
    discount_price_amount: z.number(),
    total_price_currency: z.string(),
    total_price_amount: z.number(),
  }),
});

export type IValidateSubscriptionCouponRequest = z.infer<typeof ValidateSubscriptionCouponRequestSchema>;
export type IValidateSubscriptionCouponResponse = z.infer<typeof ValidateSubscriptionCouponResponseSchema>;

export const ValidateProductCouponRequestSchema = z.object({
  coupon_id: z.string(),
});

export const ValidateProductCouponResponseSchema = z.object({
  data: z.object({
    coupon_id: z.string(),
    is_valid: z.boolean(),
  }),
});

export type IValidateProductCouponRequest = z.infer<typeof ValidateProductCouponRequestSchema>;
export type IValidateProductCouponResponse = z.infer<typeof ValidateProductCouponResponseSchema>;

export const ValidateAppointmentCouponRequestSchema = z.object({
  coupon_id: z.string(),
});

export const ValidateAppointmentCouponResponseSchema = z.object({
  data: z.object({
    coupon_id: z.string(),
    percent_off: z.number(),
    amount_off: z.number(),
    type: z.string(),
    is_valid: z.boolean(),
  }),
});

export type IValidateAppointmentCouponRequest = z.infer<typeof ValidateAppointmentCouponRequestSchema>;
export type IValidateAppointmentCouponResponse = z.infer<typeof ValidateAppointmentCouponResponseSchema>;

export const ValidateTestCouponRequestSchema = z.object({
  coupon_id: z.string(),
});

export const ValidateTestCouponResponseSchema = z.object({
  data: z.object({
    coupon_id: z.string(),
    percent_off: z.number(),
    amount_off: z.number(),
    type: z.string(),
    is_valid: z.boolean(),
  }),
});

export type IValidateTestCouponRequest = z.infer<typeof ValidateTestCouponRequestSchema>;
export type IValidateTestCouponResponse = z.infer<typeof ValidateTestCouponResponseSchema>;

export const ProductPriceSchema = z.object({
  id: z.string(),
  name: z.string(),
  original_price: z.number(),
  discount: z.number(),
  discount_percentage: z.number(),
  final_price: z.number(),
  currency: z.string(),
});

export type IProductPrice = z.infer<typeof ProductPriceSchema>;

export const ProductMetadataSchema = z.object({
  key: z.string(),
  value: z.string(),
});

export type IProductMetadata = z.infer<typeof ProductMetadataSchema>;

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  country: z.string(),
  life_stage: z.string(),
  kind: z.string(),
  vendor: z.string(),
  image_url: z.string(),
  thumbnail_url: z.string(),
  unit_label: z.string(),
  category: z.string(),
  sub_category: z.string(),
  body_site: z.string(),
  status: z.string(),
  stock: z.number(),
  is_out_of_stock: z.boolean(),
  prices: z.array(ProductPriceSchema),
  metadata: z.array(ProductMetadataSchema),
  quantity: z.number(),
});

export type IProduct = z.infer<typeof ProductSchema>;

export const PaymentGetProductParamsSchema = z.object({
  page: z.number().default(1),
  limit: z.number().default(25),
  order_by: z.string().optional(),
  sort_by: z.string().optional(),
  country: z.string().optional(),
  category: z.string().optional(),
  sub_category: z.string().optional(),
  name: z.string().optional(),
  kind: z.string().optional(),
  life_stage: z.string().optional(),
  vendor: z.string().optional(),
});

export const PaymentGetProductResponseSchema = z.object({
  data: z.object({
    products: z.array(ProductSchema),
  }),
  metadata: MetadataPagination,
});

export type IPaymentGetProductParams = z.infer<typeof PaymentGetProductParamsSchema>;
export type IPaymentGetProductResponse = z.infer<typeof PaymentGetProductResponseSchema>;

export const PaymentGetProductFiltersResponseSchema = z.object({
  data: z.object({
    life_stage: z.array(z.object({ title: z.string(), value: z.string() })),
    product_type: z.array(z.object({ title: z.string(), value: z.string() })),
  }),
});

export type IPaymentGetProductFiltersResponse = z.infer<typeof PaymentGetProductFiltersResponseSchema>;

export const PaymentGetProductByIdResponseSchema = z.object({
  data: ProductSchema,
});

export type IPaymentGetProductByIdResponse = z.infer<typeof PaymentGetProductByIdResponseSchema>;

export const PaymentGetProductRecommendationResponseSchema = z.object({
  data: z.object({
    products: z.array(ProductSchema),
  }),
});

export type IPaymentGetProductRecommendationResponse = z.infer<typeof PaymentGetProductRecommendationResponseSchema>;

export const CartProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  country: z.string(),
  life_stage: z.string(),
  kind: z.string(),
  vendor: z.string(),
  image_url: z.string(),
  thumbnail_url: z.string(),
  unit_label: z.string(),
  category: z.string(),
  sub_category: z.string(),
  body_site: z.string(),
  status: z.string(),
  note: z.string().optional(),
  price_id: z.string(),
  product_id: z.string(),
  original_price: z.number(),
  final_price: z.number(),
  discount: z.number(),
  quantity: z.number(),
});

export type ICartProduct = z.infer<typeof CartProductSchema>;

export const CartShippingSchema = z.object({
  id: z.string(),
  name: z.string(),
  amount_cents: z.number(),
  currency: z.string(),
  address_line1: z.string(),
  address_line2: z.string(),
  address_line3: z.string(),
  coordinates: z.string(),
  country: z.string(),
  postal_code: z.string(),
  recipient: z.string(),
  phone_number: z.string(),
});

export type ICartShipping = z.infer<typeof CartShippingSchema>;

export const CartDiscountSchema = z.object({
  id: z.string(),
  amount_cents: z.number(),
  currency: z.string(),
  name: z.string(),
  kind: z.string(),
  code: z.string(),
});

export type ICartDiscount = z.infer<typeof CartDiscountSchema>;

export const AppointmentDetailsSchema = z.object({
  id: z.string(),
  count_reschedule: z.number(),
  current_location: z.string(),
  date_of_birth: z.string(),
  doctor_id: z.string(),
  doctor_name: z.string(),
  email: z.string(),
  end_date_time: z.string(),
  expired_at: z.string(),
  focus_area: z.string(),
  gender: z.string(),
  information: z.string(),
  name: z.string(),
  payment_id: z.string(),
  phone_number: z.string(),
  relationship_status: z.string(),
  start_date_time: z.string(),
  status: z.string(),
  timezone: z.string(),
  type: z.string(),
  user_id: z.string(),
  video_platform: z.string(),
  video_url: z.string(),
  treatment_date_plan: z.string(),
  past_locations: z.string(),
});

export const CourseSubscriptionDetailSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  images: z.object({
    header_image: z.string(),
  }),
  subscription_status: z.enum(["ACTIVE", "INACTIVE", "NEVER", "CANCELLED"]),
  subscription_id: z.string().nullable(),
  subscription_start_date: z.string().nullable(),
  subscription_end_date: z.string().nullable(),
  subscription_is_membership: z.boolean(),
});

export type IAppointmentDetailsSchema = z.infer<typeof AppointmentDetailsSchema>;

export const CartSchema = z.object({
  id: z.string(),
  amount_cents: z.number(),
  original_amount_cents: z.number(),
  discount_cents: z.number(),
  currency: z.string(),
  products: z.array(CartProductSchema),
  shipping: z.array(CartShippingSchema),
  discounts: z.array(CartDiscountSchema),
  total_quantity: z.number(),
  kind: z.string(),
  status: z.string(),
  checked_out_at: z.date().optional(),
  delivered_at: z.date().optional(),
  receive_by: z.date().optional(),
  delivery_estimation: z.date().optional(),
  latest_delivery_estimation: z.date().optional(),
  payment_method: z.string().optional(),
  last_4_digits: z.string().optional(),
  paid_at: z.date().optional(),
  sent_at: z.date().optional(),
  completed_at: z.date().optional(),
  cancelled_at: z.date().optional(),
  cancellation_reason: z.string().optional(),
  custom_detail: z.union([
    AppointmentDetailsSchema.extend({
      data: AppointmentDetailsSchema.optional(),
    }),
    z.record(z.string(), z.string()),
  ]),
});

export type ICart = z.infer<typeof CartSchema>;
export type ICartCourseSubscription = z.infer<typeof CourseSubscriptionDetailSchema>;

export const PaymentGetCartsParamsSchema = z.object({
  page: z.number().default(1),
  limit: z.number().default(25),
  order_by: z.string().optional(),
  sort_by: z.string().optional(),
  status: z.string().optional(),
  kind: z.string().optional(),
});

export const PaymentGetCartsResponseSchema = z.object({
  data: z.object({
    carts: z.array(CartSchema),
  }),
  metadata: MetadataPagination,
});

export type IPaymentGetCartsParams = z.infer<typeof PaymentGetCartsParamsSchema>;
export type IPaymentGetCartsResponse = z.infer<typeof PaymentGetCartsResponseSchema>;

export const PaymentGetCurrentCartResponseSchema = z.object({
  data: CartSchema,
});

export type IPaymentGetCurrentCartResponse = z.infer<typeof PaymentGetCurrentCartResponseSchema>;

export const PaymentGetCartByIdResponseSchema = z.object({
  data: CartSchema,
});

export type IPaymentGetCartByIdResponse = z.infer<typeof PaymentGetCartByIdResponseSchema>;

export const PaymentPutCurrentCartProductRequestSchema = z.object({
  product_id: z.string(),
  price_id: z.string(),
  quantity: z.number(),
  note: z.string().optional(),
});

export type IPaymentPutCurrentCartProductRequest = z.infer<typeof PaymentPutCurrentCartProductRequestSchema>;

export const PaymentPutCurrentCartDiscountRequestSchema = z.object({
  code: z.string(),
});

export type IPaymentPutCurrentCartDiscountRequest = z.infer<typeof PaymentPutCurrentCartDiscountRequestSchema>;

export const PaymentPutCurrentCartShippingRequestSchema = z.object({
  name: z.string(),
  amount_cents: z.number(),
  currency: z.string(),
  address_line1: z.string(),
  address_line2: z.string(),
  address_line3: z.string(),
  coordinates: z.string(),
  country: z.string(),
  postal_code: z.string(),
  recipient: z.string(),
  phone_number: z.string(),
});

export type IPaymentPutCurrentCartShippingRequest = z.infer<typeof PaymentPutCurrentCartShippingRequestSchema>;

export const PaymentPutCurrentCartRequestSchema = z.object({
  products: z.array(PaymentPutCurrentCartProductRequestSchema),
  discount: z.array(PaymentPutCurrentCartDiscountRequestSchema),
  shipping: z.array(PaymentPutCurrentCartShippingRequestSchema),
});

export const PaymentPutCurrentCartResponseSchema = z.object({
  data: CartSchema,
});

export type IPaymentPutCurrentCartRequest = z.infer<typeof PaymentPutCurrentCartRequestSchema>;

export type IPaymentPutCurrentCartResponse = z.infer<typeof PaymentPutCurrentCartResponseSchema>;

export const PaymentReactivateCourseSubscriptionResponseSchema = z.object({
  data: z.object({
    subscription_id: z.string(),
  }),
});

export type IPaymentReactivateCourseSubscriptionResponse = z.infer<typeof PaymentPutCurrentCartResponseSchema>;
