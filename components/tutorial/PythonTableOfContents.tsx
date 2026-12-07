"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { TableOfContentsItem } from "@/types/tutorial";

interface PythonTableOfContentsProps {
  placement: "mobile" | "sidebar";
}

export default function PythonTableOfContents({
  placement,
}: PythonTableOfContentsProps) {
  const pathname = usePathname();
  const [items, setItems] = useState<TableOfContentsItem[]>([]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const currentPage = Array.from(
        document.querySelectorAll<HTMLElement>(
          ".tutorial-main[data-tutorial-path]",
        ),
      ).find(
        (page) =>
          page.dataset.tutorialPath === pathname &&
          page.getClientRects().length > 0,
      );
      const headings = Array.from(
        currentPage?.querySelectorAll<HTMLElement>(
          ".tutorial-article-content h2",
        ) ?? [],
      );
      const nextItems = headings.flatMap((heading) => {
        const label = heading.textContent?.trim();
        return label && heading.id ? [{ id: heading.id, label }] : [];
      });

      setItems(nextItems);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  if (items.length === 0) return null;

  if (placement === "mobile") {
    return (
      <nav className="mobile-table-of-contents" aria-label="On this page">
        <strong>On this page</strong>
        {items.map((item) => (
          <a href={`#${item.id}`} key={item.id}>
            {item.label}
          </a>
        ))}
      </nav>
    );
  }

  return (
    <section className="right-sidebar-section">
      <h2>On this page</h2>
      <nav aria-label="On this page">
        {items.map((item, index) => (
          <a
            className={index === 0 ? "toc-link is-current" : "toc-link"}
            href={`#${item.id}`}
            key={item.id}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </section>
  );
}
