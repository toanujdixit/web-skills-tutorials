import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { LessonNavigationTarget } from "@/types/tutorial";

interface PreviousNextNavigationProps {
  previous?: LessonNavigationTarget;
  next?: LessonNavigationTarget;
}

interface LessonActionProps {
  item: LessonNavigationTarget;
  direction: "previous" | "next";
}

function LessonAction({ item, direction }: LessonActionProps) {
  const className = direction === "next" ? "next-lesson-link" : undefined;
  const content = (
    <>
      {direction === "previous" ? <ArrowLeft aria-hidden="true" size={16} /> : null}
      <span>
        <small>{direction === "next" ? "NEXT - " : "PREVIOUS"}</small>
        <strong>{item.label}</strong>
      </span>
      {direction === "next" ? <ArrowRight aria-hidden="true" size={16} /> : null}
    </>
  );

  return (
    <Link className={className} href={item.href}>
      {content}
    </Link>
  );
}

export default function PreviousNextNavigation({
  previous,
  next,
}: PreviousNextNavigationProps) {
  if (!previous && !next) return null;

  return (
    <nav className="previous-next-navigation" aria-label="Lesson navigation">
      {previous ? <LessonAction direction="previous" item={previous} /> : <span />}
      {next ? <LessonAction direction="next" item={next} /> : null}
    </nav>
  );
}
