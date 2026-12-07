import Link from "next/link";
import { ArrowUpRight, Bookmark, Sparkles } from "lucide-react";
import type { RightSidebarConfig } from "@/types/tutorial";
import { HtmlPlaygroundTrigger } from "@/components/tutorial/HtmlPlayground";
import PythonTableOfContents from "@/components/tutorial/PythonTableOfContents";

interface RightSidebarProps extends RightSidebarConfig {
  showHtmlPlayground?: boolean;
  showPythonTableOfContents?: boolean;
}

export default function RightSidebar({
  tableOfContents = [],
  relatedTopics = [],
  resources = [],
  promotion,
  showHtmlPlayground = false,
  showPythonTableOfContents = false,
}: RightSidebarProps) {
  return (
    <aside
      className="tutorial-right-sidebar"
      aria-label="Additional lesson navigation"
    >
      {showHtmlPlayground ? <HtmlPlaygroundTrigger /> : null}
      {showPythonTableOfContents ? (
        <PythonTableOfContents placement="sidebar" />
      ) : null}
      {tableOfContents.length > 0 ? (
        <section className="right-sidebar-section">
          <h2>On this page</h2>
          <nav aria-label="On this page">
            {tableOfContents.map((item, index) => (
              <a className={index === 0 ? "toc-link is-current" : "toc-link"} href={`#${item.id}`} key={item.id}>
                {item.label}
              </a>
            ))}
          </nav>
        </section>
      ) : null}
      {relatedTopics.length > 0 ? (
        <section className="right-sidebar-section">
          <h2>Related topics</h2>
          {relatedTopics.map((topic) => (
            <Link className="related-topic-link" href={topic.href} key={topic.label}>
              {topic.label}<ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          ))}
        </section>
      ) : null}
      {resources.length > 0 ? (
        <section className="right-sidebar-section">
          <h2>Learning resources</h2>
          {resources.map((resource) => (
            <Link className="related-topic-link" href={resource.href} key={resource.label}>
              {resource.label}<ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          ))}
        </section>
      ) : null}
      {promotion ? (
        <section className="learning-promo">
          <span className="promo-icon"><Sparkles aria-hidden="true" size={16} /></span>
          <h2>{promotion.title}</h2>
          <p>{promotion.description}</p>
          <Link href={promotion.href}>
            <Bookmark aria-hidden="true" size={14} /> {promotion.linkLabel}
          </Link>
        </section>
      ) : null}
    </aside>
  );
}
