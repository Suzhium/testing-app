import { z } from "zod";

export const ChapterPageAnswerSchema = z.object({
  value: z.string(),
  text: z.string(),
});

export type IChapterPageAnswer = z.infer<typeof ChapterPageAnswerSchema>;

export const ChapterPageSchema = z.object({
  id: z.string(),
  page: z.number(),
  page_type: z.string(),
  title: z.string(),
  description: z.string(),
  image_urls: z.string(),
  question: z.string(),
  answers: z.array(ChapterPageAnswerSchema),
  correct_answers: z.array(z.string()),
  lang: z.string().optional(),
  is_free: z.boolean(),
  basic_access: z.boolean().optional(),
});

export type IChapterPage = z.infer<typeof ChapterPageSchema>;

export const ChapterSchema = z.object({
  id: z.string(),
  chapter: z.number(),
  title: z.string(),
  description: z.string(),
  transcript: z.string().nullable().optional(),
  audio_url: z.string().optional(),
  progress: z.number(),
  pages: z.array(ChapterPageSchema),
  is_free: z.boolean(),
  basic_access: z.boolean().optional(),
});

export type IChapter = z.infer<typeof ChapterSchema>;

export const ModuleSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  header_img_url: z.string(),
  thumbnail_img_url: z.string(),
  pillar: z.string(),
  last_updated_by: z.string(),
  status: z.string(),
  last_page_id: z.string(),
  last_chapter_id: z.string(),
  progress: z.number(),
  is_free: z.boolean(),
  is_visible: z.boolean(),
  chapters: z.array(ChapterSchema),
  updated_at: z.string(),
});

export type IModule = z.infer<typeof ModuleSchema>;

export const GetModuleDetailResponseSchema = z.object({
  data: ModuleSchema,
});

export type IGetModuleDetailResponse = z.infer<typeof GetModuleDetailResponseSchema>;
