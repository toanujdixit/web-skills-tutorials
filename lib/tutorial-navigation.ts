import type { SidebarLinkItem, SubjectConfig } from "@/types/navigation";
import type { LessonNavigationTarget } from "@/types/tutorial";

export function getLessons(items: SidebarLinkItem[]): SidebarLinkItem[] {
  return items.flatMap((item) => {
    const isLesson =
      ("href" in item && typeof item.href === "string") ||
      ("comingSoon" in item && item.comingSoon === true);
    const currentItem = isLesson ? [item] : [];
    const children =
      "children" in item && item.children ? getLessons(item.children) : [];
    return [...currentItem, ...children];
  });
}

type PublishedLesson = Extract<
  SidebarLinkItem,
  { href: string; slug: string }
>;

function isPublishedLesson(item: SidebarLinkItem): item is PublishedLesson {
  return (
    "href" in item &&
    typeof item.href === "string" &&
    "slug" in item &&
    typeof item.slug === "string"
  );
}

function getPublishedLessons(subject: SubjectConfig): PublishedLesson[] {
  return subject.navigation
    .flatMap((group) => getLessons(group.items))
    .filter(isPublishedLesson);
}

export function getNextLesson(
  subject: SubjectConfig,
  currentSlug: string,
): LessonNavigationTarget | undefined {
  const lessons = getPublishedLessons(subject);
  const currentIndex = lessons.findIndex((item) => item.slug === currentSlug);
  if (currentIndex < 0) return undefined;

  const nextLesson = lessons[currentIndex + 1];
  return nextLesson
    ? { label: nextLesson.label, href: nextLesson.href }
    : undefined;
}

export function getPreviousLesson(
  subject: SubjectConfig,
  currentSlug: string,
): LessonNavigationTarget | undefined {
  const lessons = getPublishedLessons(subject);
  const currentIndex = lessons.findIndex((item) => item.slug === currentSlug);
  if (currentIndex <= 0) return undefined;

  const previousLesson = lessons[currentIndex - 1];
  return previousLesson
    ? { label: previousLesson.label, href: previousLesson.href }
    : undefined;
}
