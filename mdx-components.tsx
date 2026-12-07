import type { MDXComponents } from "mdx/types";
import { isValidElement, type ReactNode } from "react";
import CodeExample from "@/components/tutorial/CodeExample";
import LearningViz from "@/components/tutorial/LearningViz";
import PythonPlayground from "@/components/tutorial/PythonPlayground";

const languageNames: Record<string, string> = {
  bash: "Terminal",
  css: "CSS",
  html: "HTML",
  javascript: "JavaScript",
  js: "JavaScript",
  json: "JSON",
  py: "Python",
  python: "Python",
  sh: "Terminal",
  shell: "Terminal",
  text: "Output",
  ts: "TypeScript",
  typescript: "TypeScript",
};

function isCodeLabel(children: ReactNode) {
  if (!isValidElement<{ children?: ReactNode }>(children)) return false;
  const label = children.props.children;
  return (
    typeof label === "string" &&
    (label.trim() === "Python code" || label.trim() === "Output")
  );
}

function getTextContent(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(getTextContent).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(children)) {
    return getTextContent(children.props.children);
  }
  return "";
}

function createHeadingId(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[`'"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const components: MDXComponents = {
  LearningViz,
  PythonPlayground,
  h1: ({ className, ...props }) => (
    <h1 className={["mdx-heading", className].filter(Boolean).join(" ")} {...props} />
  ),
  h2: ({ className, ...props }) => (
    <h2 className={["mdx-subheading", className].filter(Boolean).join(" ")} {...props} />
  ),
  h3: ({ className, ...props }) => (
    <h3 className={["mdx-heading-3", className].filter(Boolean).join(" ")} {...props} />
  ),
  h4: ({ className, ...props }) => (
    <h4 className={["mdx-heading-4", className].filter(Boolean).join(" ")} {...props} />
  ),
  h5: ({ className, ...props }) => (
    <h5 className={["mdx-heading-5", className].filter(Boolean).join(" ")} {...props} />
  ),
  h6: ({ className, ...props }) => (
    <h6 className={["mdx-heading-6", className].filter(Boolean).join(" ")} {...props} />
  ),
  p: ({ children, className, ...props }) => (
    <p
      className={[
        "mdx-paragraph",
        isCodeLabel(children) ? "mdx-code-label" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </p>
  ),
  pre: ({ children, className }) => {
    if (!isValidElement<{ className?: string; children?: ReactNode }>(children)) {
      return <pre className={className}>{children}</pre>;
    }

    const codeClassName = children.props.className ?? "";
    const language = codeClassName.match(/language-([\w-]+)/)?.[1] ?? "text";
    const code =
      typeof children.props.children === "string"
        ? children.props.children
        : "";
    const title =
      languageNames[language] ??
      language.replace(/[-_]/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

    return (
      <CodeExample
        code={code}
        language=""
        title={title}
      />
    );
  },
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={["mdx-blockquote", className].filter(Boolean).join(" ")}
      {...props}
    />
  ),
};

export function createPythonMdxComponents(pathname: string): MDXComponents {
  const routeId = createHeadingId(pathname) || "python";
  const occurrences = new Map<string, number>();

  return {
    h2: ({ children, className, ...props }) => {
      const baseId = `${routeId}-${createHeadingId(getTextContent(children)) || "section"}`;
      const occurrence = occurrences.get(baseId) ?? 0;
      occurrences.set(baseId, occurrence + 1);

      return (
        <h2
          className={["mdx-subheading", className].filter(Boolean).join(" ")}
          id={occurrence === 0 ? baseId : `${baseId}-${occurrence + 1}`}
          {...props}
        >
          {children}
        </h2>
      );
    },
  };
}

export function useMDXComponents(): MDXComponents {
  return components;
}
