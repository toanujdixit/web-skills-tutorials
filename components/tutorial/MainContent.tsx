import type { ReactNode } from "react";
import type {
  BreadcrumbItem,
  LessonNavigationTarget,
  TableOfContentsItem,
} from "@/types/tutorial";
import Breadcrumbs from "./Breadcrumbs";
import TutorialHeader from "./TutorialHeader";
import TableOfContents from "./TableOfContents";
import PythonTableOfContents from "./PythonTableOfContents";
import PreviousNextNavigation from "./PreviousNextNavigation";

interface MainContentProps {
  subject: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  tableOfContents?: TableOfContentsItem[];
  showPythonTableOfContents?: boolean;
  tutorialPath?: string;
  children: ReactNode;
  readingTime?: string;
  difficulty?: string;
  previous?: LessonNavigationTarget;
  next?: LessonNavigationTarget;
}

export default function MainContent({
  subject,
  title,
  description,
  breadcrumbs,
  tableOfContents = [],
  showPythonTableOfContents = false,
  tutorialPath,
  children,
  readingTime,
  difficulty,
  previous,
  next,
}: MainContentProps) {
  return (
    <main className="tutorial-main" data-tutorial-path={tutorialPath}>
      <Breadcrumbs items={breadcrumbs} />
      <article>
        <TutorialHeader
          description={description}
          difficulty={difficulty}
          readingTime={readingTime}
          subject={subject}
          title={title}
        />
        {showPythonTableOfContents ? (
          <PythonTableOfContents placement="mobile" />
        ) : (
          <TableOfContents items={tableOfContents} />
        )}
        <div className="tutorial-article-content">{children}</div>
        <PreviousNextNavigation next={next} previous={previous} />
      </article>
    </main>
  );
}
