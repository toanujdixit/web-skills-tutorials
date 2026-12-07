import type { ReactNode } from "react";
import type { SubjectConfig } from "@/types/navigation";
import SiteHeader from "./SiteHeader";
import TechnologyNavigation from "./TechnologyNavigation";
import TutorialSidebar from "./TutorialSidebar";
import RightSidebar from "./RightSidebar";
import PythonPlayground from "@/components/tutorial/PythonPlayground";
import HtmlPlayground from "@/components/tutorial/HtmlPlayground";

interface TutorialLayoutProps {
  subject: SubjectConfig;
  children: ReactNode;
}

export default function TutorialLayout({
  subject,
  children,
}: TutorialLayoutProps) {
  const showPythonPlayground = subject.slug === "python";
  const showHtmlPlayground = subject.slug === "html";
  const rightSidebar = subject.rightSidebar;

  return (
    <div className="learning-app">
      <SiteHeader />
      <TechnologyNavigation activeSubject={subject.slug} />
      <div
        className={[
          "tutorial-workspace",
          !rightSidebar ? " without-right-sidebar" : "",
        ].join("")}
      >
        <TutorialSidebar subject={subject} />
        {children}
        {rightSidebar ? (
          <RightSidebar
            {...rightSidebar}
            showHtmlPlayground={showHtmlPlayground}
            showPythonTableOfContents={showPythonPlayground}
          />
        ) : null}
        {showPythonPlayground ? <PythonPlayground /> : null}
        {showHtmlPlayground ? <HtmlPlayground /> : null}
      </div>
    </div>
  );
}
