import type { RightSidebarConfig } from "./tutorial";

export type SubjectSlug =
  | "html"
  | "css"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "nodejs"
  | "python"
  | "sql";

export interface TechnologyItem {
  slug: SubjectSlug;
  label: string;
  href: string;
}

export type SidebarLinkItem =
  | {
      label: string;
      href: string;
      slug: string;
      contentFile?: string;
      children?: never;
      comingSoon?: never;
    }
  | {
      label: string;
      href?: string;
      slug?: string;
      children: SidebarLinkItem[];
      comingSoon?: never;
    }
  | {
      label: string;
      comingSoon: true;
      href?: never;
      slug?: never;
      children?: never;
    };

export interface SidebarGroup {
  title: string;
  items: SidebarLinkItem[];
}

export interface SubjectConfig {
  slug: SubjectSlug;
  label: string;
  description: string;
  navigation: SidebarGroup[];
  rightSidebar?: RightSidebarConfig;
}
