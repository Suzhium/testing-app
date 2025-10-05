import { TPrice } from "@/types/locale";
import { CardBrand } from "./payment-method";

export type TLearnPillarStatus = "PUBLISHED";
export type TLearnCourseStatus = "DRAFT" | "PUBLISHED";
export type TLearnCourseKey = "egg-freezing" | "ivf" | "menopause";
export type TLearnStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
export type TLearnSubscriptionStatus = "ACTIVE" | "INACTIVE" | "NEVER" | "CANCELLED";
export type TLearnChapterStatus = TLearnStatus;
export type TLearnPillar = {
  id: string;
  name: string;
  description: string;
  slug: string;
  status: TLearnPillarStatus;
  estimated_time: null;
};

export type TLearnCoursePrice = TPrice & {
  price_stripe_id: string;
  product_stripe_id: string;
};

export type TLearnSubscription = {
  subscription_status: TLearnSubscriptionStatus;
  subscription_id: string | null;
  subscription_start_date: string | null;
  subscription_end_date: string | null;
  subscription_is_membership: boolean;
};

export type TLearnCourseResource = {
  title: string;
  url?: string;
  locked: boolean;
};
export type TLearnCourse = TLearnSubscription & {
  id: string;
  name: string;
  description: string;
  slug: string;
  prices: Array<TLearnCoursePrice>;
  status: TLearnCourseStatus;
  key_points: Array<string>;
  tags: Array<string>;
  number_of_modules: number;
  estimated_time: number | null;
  modules: Array<TLearnModule> | null;
  time_remaining: number | null;
  progress: number;
  progress_status: TLearnStatus;
  images: {
    header_image: string;
  };
  metadata: {
    additional_description: string;
    additional_title: string;
  };

  testimonials?: TLearnCourseTestimonial[]; // Only available for Internal API calls, from the server
  last_module_id?: string;
  last_chapter_id?: string;
  last_page?: number;
  resources?: Array<TLearnCourseResource>;
};

export type TLearnCourseTestimonial = {
  id: string;
  content: string;
  author_title: string;
  author_name: string;
  author_avatar: string;
  author_age: number;
};

export type TLearnModule = {
  id: string;
  title: string;
  description: string;
  header_img_url: string;
  header_img_alt: string;
  thumbnail_img_url: string;
  thumbnail_img_alt: string;
  pillar: string;
  status: TLearnStatus;
  last_updated_by: string;
  has_feature_access: boolean;
  is_free: boolean;
  is_visible: boolean;
  updated_at: string;
  course_id: string;
  course_title: string;
  course_description: string;
  course_images: {
    header_image: string;
  };
  course_time_estimation: number | null;
  pillar_id: TLearnPillar["id"];
  pillar_name: TLearnPillar["name"] | null;
  pillar_description: TLearnPillar["description"] | null;
  pillar_time_estimation: TLearnPillar["estimated_time"] | null;
  module_time_estimation?: number | null; // Only used in useApiGetModuleList
  module_time_remaining?: number | null; // Only used in useApiGetModuleList
  estimated_time?: number | null;
  time_remaining?: number | null;
  chapters: null | Array<TLearnChapter>;
  slug?: string | string; // Only available on free module
  last_chapter_id?: string;
  last_page?: number;
};

export type TLearnChapter = {
  id: string;
  chapter: number;
  title: string;
  description: string;
  transcript: string | null;
  audio_url: string;
  progress: number;
  pages: Array<TLearnPage> | null;
  is_free: boolean;
  basic_access: boolean;
  estimated_time?: number | null;
  time_remaining?: number | null;
  has_page_access?: boolean;
  status?: TLearnStatus;
  last_page?: number;
};

export type TLearnModuleWithStatus = TLearnModule & {
  status?: TLearnStatus;
  progress?: number;
};

export type TLearnPageAnswerValue = string;

export type TLearnPageAnswer = {
  value: TLearnPageAnswerValue;
  text: string;
};

export type TLearnPageType = "paragraph" | "question";
export type TLearnPageTooltip = {
  id: string;
  chapter_page_id: string;
  target_word: string;
  tooltip_content: string;
  case_sensitive: boolean;
  match_whole_word: boolean;
  first_occurrence_only: boolean;
  created_at: string;
  updated_at: string;
};

export type TLearnPage = {
  id: string;
  page: number;
  page_type: TLearnPageType;
  title: string;
  description: string;
  youtube_video_url?: string;
  image_urls: string;
  question: string;
  answers: Array<TLearnPageAnswer> | null;
  correct_answers: Array<TLearnPageAnswerValue> | null;
  lang: string;
  is_free: boolean;
  basic_access: boolean;
  tooltips: Array<TLearnPageTooltip>;
  cta_title: string;
  cta_label: string;
  cta_avatar: string;
  cta_link: string;
  reference_sources: Array<string>;
  estimated_time: null;
};

export type TLearnCourseSubscriptionPayload = {
  coupon_id?: string;
  course_id: TLearnCourse["id"];
  return_url: string;
  price_id: string;
  product_id: string;
};

export type TLearnPaymentMethod = {
  id: string;
  brand: CardBrand;
  last_digits: string;
  exp_month: number;
  exp_year: number;
  country: string; // "US", etc
  issuer: string;
  funding: string;
};
