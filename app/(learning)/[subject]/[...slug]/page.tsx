import { notFound } from "next/navigation";
import type { MDXContent } from "mdx/types";
import { createPythonMdxComponents } from "@/mdx-components";
import MainContent from "@/components/tutorial/MainContent";
import SubjectIntroductionContent from "@/components/tutorial/SubjectIntroductionContent";
import { getSubject, subjects } from "@/data/tutorials/navigation";
import {
  getLessons,
  getNextLesson,
  getPreviousLesson,
} from "@/lib/tutorial-navigation";

export async function generateStaticParams() {
  return Object.values(subjects).flatMap((subject) => [
    { subject: subject.slug, slug: ["introduction"] },
    ...subject.navigation.flatMap((group) =>
      getLessons(group.items).flatMap((item) =>
        "href" in item &&
        typeof item.href === "string" &&
        item.slug &&
        item.slug !== "introduction"
          ? [{ subject: subject.slug, slug: [item.slug] }]
          : [],
      ),
    ),
  ]);
}

export default async function LessonPage({
  params,
}: PageProps<"/[subject]/[...slug]">) {
  const { subject: subjectSlug, slug } = await params;
  const subject = getSubject(subjectSlug);
  if (!subject || slug.length !== 1) notFound();

  const lessons = getLessons(
    subject.navigation.flatMap((group) => group.items),
  );
  const lesson = lessons.find(
    (item) =>
      "slug" in item &&
      item.slug === slug[0] &&
      "href" in item &&
      typeof item.href === "string",
  );
  if (!lesson) notFound();

  if (slug[0] === "introduction" && subjectSlug === "html") {
    return <SubjectIntroductionContent subject={subject} />;
  }

  const contentSlug =
    "contentFile" in lesson && lesson.contentFile
      ? lesson.contentFile
      : slug[0];
  const { default: Lesson, metadata } = await import(
    `@/content/tutorials/${subjectSlug}/${contentSlug}.mdx`
  );
  const LessonContent: MDXContent = Lesson;

  return (
    <MainContent
      breadcrumbs={[
        { label: metadata.subject, href: `/${subject.slug}/introduction` },
        { label: metadata.title },
      ]}
      description={metadata.description}
      difficulty={metadata.difficulty}
      readingTime={metadata.readingTime}
      showPythonTableOfContents={subjectSlug === "python"}
      subject={metadata.subject}
      title={metadata.title}
      tutorialPath={
        subjectSlug === "python"
          ? `/${subject.slug}/${slug[0]}`
          : undefined
      }
      previous={getPreviousLesson(subject, slug[0])}
      next={getNextLesson(subject, slug[0])}
    >
      <LessonContent
        components={
          subjectSlug === "python"
            ? createPythonMdxComponents(`/${subject.slug}/${slug[0]}`)
            : undefined
        }
      />
    </MainContent>
  );
}
