export interface Pillar {
  image: string;
  value: string;
  title: string;
  desciption: string;
}

export interface updateProgressRequest {
  moduleId: string;
  chapterId: string;
  pageId: string;
}

export interface page {
  id: string;
  description: string;
  title: string;
  image_urls: string;
  page: number;
  page_type: "paragraph" | "question" | "";
  correct_answers: string[];
  question: string;
  is_free: boolean;
  answers: {
    value: string;
    text: string;
  }[];
}

export interface chapter {
  id: string;
  chapter: number;
  progress: number;
  description: string;
  title: string;
  is_free: boolean;
  pages: page[];
}

export interface moduleDetail {
  id: string;
  description: string;
  title: string;
  header_img_url: string;
  status: string;
  is_free: boolean;
  chapters: chapter[];
}
