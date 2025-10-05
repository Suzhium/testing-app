import { TLearnChapter, TLearnCourse, TLearnModule, TLearnStatus } from "@/types/learn";

const getStatusLabel = (status: TLearnStatus): string => {
  switch (status) {
    case "IN_PROGRESS":
      return "In Progress";

    case "COMPLETED":
      return "Completed";

    default:
      return "Not Started";
  }
};

const getIsChapterLocked = (chapter: TLearnChapter) => !chapter.has_page_access;

const getNextAvailableModule = (course: TLearnCourse) => {
  if (!course.modules || course.modules.length === 0) return null;

  // Find the first module in progress
  const inProgressModule = course.modules.find((module) => module.status === "IN_PROGRESS");
  if (inProgressModule) return inProgressModule;

  // Find the first module not started
  const notStartedModule = course.modules.find((module) => module.status === "NOT_STARTED");
  if (notStartedModule) return notStartedModule;

  // Default to the first module
  return course.modules[1];
};

const getNextAvailableChapter = (module: TLearnModule) => {
  if (!module.chapters || module.chapters.length === 0) return null;

  // Find the first chapter in progress
  const inProgressChapter = module.chapters.find((chapter) => chapter.status === "IN_PROGRESS");
  if (inProgressChapter) return inProgressChapter;

  // Find the first chapter not started
  const notStartedChapter = module.chapters.find((chapter) => chapter.status === "NOT_STARTED");
  if (notStartedChapter) return notStartedChapter;

  // Default to the first chapter
  return module.chapters[0];
};

const getLastPage = (chapter: TLearnChapter) => {
  if (!chapter.pages || chapter.pages.length === 0 || !chapter.progress) return 1;
  const totalPages = chapter.pages.length;
  const lastPage = Math.ceil((chapter.progress / 100) * totalPages);

  return lastPage > 0 ? lastPage : 1;
};

export { getStatusLabel, getIsChapterLocked, getNextAvailableChapter, getNextAvailableModule, getLastPage };
