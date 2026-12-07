export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface TableOfContentsItem {
  id: string;
  label: string;
}

export interface LessonMetadata {
  title: string;
  description: string;
  subject: string;
  difficulty: string;
  readingTime: string;
}

export interface LessonNavigationTarget {
  label: string;
  href: string;
}

export interface RightSidebarConfig {
  tableOfContents?: TableOfContentsItem[];
  relatedTopics?: { label: string; href: string }[];
  resources?: { label: string; href: string }[];
  promotion?: {
    title: string;
    description: string;
    linkLabel: string;
    href: string;
  };
}
