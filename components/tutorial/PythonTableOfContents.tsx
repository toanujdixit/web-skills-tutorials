"use client";

import { useEffect, useRef, useState } from "react";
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
  const [activeId, setActiveId] = useState("");
  const sidebarNavRef = useRef<HTMLElement>(null);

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

  useEffect(() => {
    if (items.length === 0) return;

    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((heading): heading is HTMLElement => heading !== null);
    if (headings.length === 0) return;

    let frame = 0;
    const updateActiveHeading = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const passedHeadings = headings.filter(
          (heading) => heading.getBoundingClientRect().top <= 160,
        );
        const isAtPageBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
        const activeHeading = isAtPageBottom
          ? headings[headings.length - 1]
          : passedHeadings[passedHeadings.length - 1] ?? headings[0];

        setActiveId(activeHeading.id);
      });
    };

    updateActiveHeading();
    window.addEventListener("scroll", updateActiveHeading, { passive: true });
    window.addEventListener("resize", updateActiveHeading);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveHeading);
      window.removeEventListener("resize", updateActiveHeading);
    };
  }, [items]);

  useEffect(() => {
    if (placement !== "sidebar" || !activeId) return;

    const activeLink = sidebarNavRef.current?.querySelector<HTMLAnchorElement>(
      `a[href="#${activeId}"]`,
    );
    activeLink?.scrollIntoView({ block: "nearest" });
  }, [activeId, placement]);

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
      <nav aria-label="On this page" ref={sidebarNavRef}>
        {items.map((item) => (
          <a
            aria-current={activeId === item.id ? "location" : undefined}
            className={activeId === item.id ? "toc-link is-current" : "toc-link"}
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
