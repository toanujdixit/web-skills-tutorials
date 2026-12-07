# ADSchool Low-Level Design

## 1. Purpose and scope

This document describes the current implementation in enough detail to trace a
page from its URL or content source through routing, data lookup, rendering,
navigation, and styling. It is an as-built design, not a target architecture.
“Dashboard preview” refers to the source file under `app/`; it is not currently
an App Router page.

The application is a Next.js App Router site built with React, TypeScript,
Tailwind CSS v4, custom CSS, and local MDX. It has no backend API, database, or
account system in the current repository. The theme toggle stores its setting
in browser `localStorage`, but that component is not currently mounted.

## 2. System context

```mermaid
flowchart LR
  Browser --> Next["Next.js App Router"]
  Next --> Root["app/layout.tsx<br/>global document, fonts, metadata"]
  Root --> Home["app/page.tsx<br/>HomePage"]
  Root --> Learning["app/(learning)/[subject]/..."]
  Learning --> SubjectData["data/tutorials/subjects/*<br/>subject registry and menus"]
  Learning --> LessonData["content/tutorials/{subject}/*.mdx<br/>lesson metadata and body"]
  Learning --> SharedUI["components/layout + components/tutorial"]
  SharedUI --> CSS["app/globals.css"]
```

### Runtime boundaries

- App Router page and layout components are server components unless explicitly
  marked with `"use client"`.
- Subject routing, lesson lookup, MDX imports, and previous/next calculation
  happen on the server.
- `TutorialSidebar` is a client component because it reads the current pathname
  with `usePathname()`. `ThemeToggle` is also client-side but is not mounted by
  the current header.
- Shared layout and page content are composed as React components. Content is
  local; no fetch to a backend is involved.
- `app/globals.css` contains both the learner-site styles and the dashboard
  preview styles.

## 3. Route and render design

| URL / route | Source | Current behavior |
|---|---|---|
| `/` | `app/page.tsx` | Renders `HomePage`, which presents the learning-path links. |
| `/{subject}/{slug}` | `app/(learning)/[subject]/[...slug]/page.tsx` | Resolves a registered subject and one lesson slug; renders either the HTML introduction component or an MDX lesson. |
| Other paths | Next.js route handling | No application page is defined for the dashboard URL or for unimplemented subject/lesson routes. |

The `(learning)` segment is a route group and does not appear in the URL. The
catch-all slug is intentionally restricted to exactly one path segment by the
lesson page.

### Lesson request flow

1. `app/layout.tsx` supplies the HTML document, Geist fonts, global stylesheet,
   and site-level metadata.
2. The subject layout resolves the `subject` route parameter through
   `getSubject()`. Unknown subjects call Next.js `notFound()`.
3. For a known subject, `TutorialLayout` renders the site header, subject
   navigation, lesson sidebar, page body, and optional right sidebar.
4. The lesson page flattens the subject navigation and verifies that the slug
   corresponds to an item with a URL. Unknown or coming-soon-only slugs call
   `notFound()`.
5. `html/introduction` is handled by `SubjectIntroductionContent`, which selects
   `HtmlIntroductionContent`.
6. Other published lessons are dynamically imported from
   `content/tutorials/{subject}/{filename}.mdx`. A lesson's optional
   `contentFile` navigation property specifies its filename without the
   extension; otherwise, the route slug is used. Their named `metadata` export
   supplies the title, description, subject, difficulty, and reading time;
   their default export supplies the rendered body.
7. `MainContent` composes breadcrumbs, the lesson header, optional table of
   contents, article body, and previous/next links.
8. Previous/next links use published lessons only and skip entries marked as
   coming soon.

`generateStaticParams()` derives candidate subject/lesson paths from the
registered subjects and their navigation. It includes an introduction path for
each registered subject and includes non-introduction navigation items only
when they have a URL and slug. The subject registry currently contains HTML and
Python.

### Shared tutorial shell

```text
RootLayout
└── SubjectLayout (subject lookup + Suspense boundary)
    └── TutorialLayout
        ├── SiteHeader
        ├── TechnologyNavigation
        └── TutorialWorkspace
            ├── TutorialSidebar / MobileNavigation
            ├── LessonPage -> MainContent -> MDX or HTML introduction
            └── RightSidebar (only when subject config provides it)
```

The learning shell keeps subject-specific content outside the reusable
navigation and article components. Desktop uses sidebars; responsive CSS
replaces the left sidebar with a disclosure menu on small screens and hides the
right sidebar below the tablet breakpoint.

## 4. Data and content contracts

### Subject configuration

`SubjectSlug` is the union of supported subject identifiers. `SubjectConfig`
defines each subject's URL slug, display label, summary, sidebar groups, and
optional right-sidebar configuration. `data/tutorials/subjects/index.ts`
registers the currently supported subjects. `getSubject()` performs a lookup by
slug.

Sidebar entries form a discriminated union:

- A published lesson has `label`, `href`, and `slug`, with an optional
  `contentFile` for selecting an MDX filename that differs from its URL slug.
- A nested group has `label` and `children`.
- A placeholder has `label` and `comingSoon: true`.

The navigation helpers traverse nested groups recursively. Coming-soon items
participate in lesson ordering but are returned as disabled navigation targets;
only URL-bearing items can be opened as pages.

### MDX lesson contract

Each published MDX lesson exports metadata at the beginning of the file:

```mdx
export const metadata = {
  title: "Install Python",
  description: "Check whether Python is installed and follow the steps to install it.",
  subject: "Python",
  difficulty: "Beginner",
  readingTime: "3 min read",
};

Lesson content starts here.
```

`LessonMetadata` in `types/tutorial.ts` is the shared TypeScript contract;
`types/mdx.d.ts` declares that all `.mdx` modules provide this named export.
`next.config.ts` enables MDX and the GFM remark plugin. `@next/mdx` does not
parse YAML frontmatter by default, so the project uses a JavaScript named
export rather than YAML.

The route still uses the subject registry for route validation, lesson ordering,
and URL construction. Display metadata comes from the MDX file. This keeps
route identity/navigation separate from lesson copy.

This content `metadata` export is not Next.js route SEO metadata. The current
route reads it to populate the visible lesson header and breadcrumbs; root-page
SEO metadata is separately declared in `app/layout.tsx`.

### Current lesson set

| Content file | Purpose |
|---|---|
| `content/tutorials/python/02-introduction.mdx` | Python overview, features, syntax basics, and indentation. |
| `content/tutorials/python/04-installation.mdx` | Checks for existing Python installation and OS installation guidance. |
| `content/tutorials/python/06-first-program.mdx` | Runs a Hello World program and introduces the interactive shell. |
| `content/tutorials/python/08-syntax.mdx` | Python code-writing rules, indentation, semicolons, and comments. |

HTML introduction content is currently authored as a React component rather
than an MDX file. `data/tutorials/html-introduction.ts` holds its table-of-
contents and related right-sidebar links; the IDs there correspond to sections
in `HtmlIntroductionContent`.

## 5. Navigation behavior

- `config/site-navigation.ts` builds the technology navigation from the subject
  registry; adding a registered subject makes it appear in the home cards and
  technology bar.
- `TutorialSidebar` derives the active slug from the current pathname.
- `SidebarSection` renders top-level groups. `SidebarLink` handles linked
  lessons, disabled placeholders, and recursive nested lesson groups.
- `getLessons()` recursively flattens groups while retaining placeholders.
- `getPreviousLesson()` and `getNextLesson()` use that flattened sequence.
- `Breadcrumbs` renders the home link plus the supplied labels and optional
  link targets.
- `RightSidebar` conditionally renders the table of contents, related topics,
  resources, and promotion data. In the current registry, HTML supplies this
  configuration; Python does not.

## 6. File-by-file design

### App routes and document

| File | Responsibility |
|---|---|
| `app/layout.tsx` | Root document, Geist font variables, global CSS import, and site metadata. |
| `app/page.tsx` | Root route; delegates its UI to `HomePage`. |
| `app/globals.css` | Global resets/tokens plus dashboard, learning-shell, tutorial, home, and responsive styles. |
| `app/(learning)/[subject]/layout.tsx` | Resolves subject route parameter, returns 404 for unknown subjects, and wraps valid subjects in `TutorialLayout` under `Suspense`. |
| `app/(learning)/[subject]/[...slug]/page.tsx` | Generates lesson params; validates subject and lesson; selects HTML introduction or imports MDX; assembles `MainContent`. |
| `app/(learning)/[subject]/[...slug]/loading.tsx` | Accessible visual loading skeleton for the lesson route. |
| `app/(learning)/[subject]/not-found.tsx` | Subject-segment not-found UI with a link back to the HTML introduction. |
| `app/dashboard.tsx` | Dashboard UI prototype with query-string section selection and sample data. It is not named `page.tsx` and is not currently an App Router route. |
| `app/favicon.ico` | Browser favicon. |

### Home and layout components

| File | Responsibility |
|---|---|
| `components/home/HomePage.tsx` | Home hero and learning-path cards, driven by `technologyNavigation`. |
| `components/layout/SiteHeader.tsx` | Learner-site brand and primary navigation; header action controls are currently commented out. |
| `components/layout/PrimaryNavigation.tsx` | Renders configured primary links in desktop and mobile layouts. |
| `components/layout/TechnologyNavigation.tsx` | Subject links with active state and horizontal-scroll affordance. |
| `components/layout/TutorialLayout.tsx` | Shared shell combining site header, technology bar, left sidebar, page content, and optional right sidebar. |
| `components/layout/TutorialSidebar.tsx` | Client-side active-slug detection and desktop/mobile sidebar composition. |
| `components/layout/MobileNavigation.tsx` | Native `<details>` disclosure for the mobile lesson menu. |
| `components/layout/SidebarSection.tsx` | Collapsible group label and item list. |
| `components/layout/SidebarLink.tsx` | Recursive renderer for nested groups, active links, and disabled “Soon” items. |
| `components/layout/RightSidebar.tsx` | Optional TOC, related topics, resources, and promotion panel. |
| `components/layout/ThemeToggle.tsx` | Client-side light/dark toggle persisted in `localStorage`; not currently mounted by `SiteHeader`. |

### Tutorial components

| File | Responsibility |
|---|---|
| `components/tutorial/MainContent.tsx` | Article-level composition and shared prop contract. |
| `components/tutorial/TutorialHeader.tsx` | Lesson subject, title, description, difficulty, and reading-time display. |
| `components/tutorial/Breadcrumbs.tsx` | Accessible breadcrumb navigation. |
| `components/tutorial/TableOfContents.tsx` | Mobile article TOC from provided section IDs. |
| `components/tutorial/PreviousNextNavigation.tsx` | Previous/next links or disabled controls for upcoming lessons. |
| `components/tutorial/SubjectIntroductionContent.tsx` | Maps subject slugs to introduction implementations, falling back to a coming-soon introduction. |
| `components/tutorial/HtmlIntroductionContent.tsx` | HTML introduction article and its examples, callouts, exercise, and section anchors. |
| `components/tutorial/ComingSoonIntroductionContent.tsx` | Generic introduction placeholder for subjects without published introduction content. |
| `components/tutorial/Callout.tsx` | Informational or warning note box. |
| `components/tutorial/CodeExample.tsx` | Static labeled code block; it does not execute or syntax-highlight code. |
| `components/tutorial/ExerciseCard.tsx` | Quick-practice card linking to an in-page target. |
| `components/tutorial/TryItYourself.tsx` | Static code preview and disabled editor action; no interactive editor is connected. |
| `components/ui/button.tsx` | Base UI button wrapper with CVA variants and shared class merging. |

### Data, helpers, types, and MDX

| File | Responsibility |
|---|---|
| `config/site-navigation.ts` | Derives technology links from registered subjects and holds the currently empty primary-navigation list. |
| `data/tutorials/navigation.ts` | Shared re-export surface for subject lookup and registry. |
| `data/tutorials/subjects/index.ts` | Subject registry and slug lookup. |
| `data/tutorials/subjects/html.ts` | HTML subject description, sidebar tree, and right-sidebar configuration. |
| `data/tutorials/subjects/python.ts` | Python subject description and lesson/placeholder tree. |
| `data/tutorials/html-introduction.ts` | HTML introduction TOC IDs and supplementary sidebar data. |
| `lib/tutorial-navigation.ts` | Recursive lesson flattening and previous/next target selection. |
| `lib/utils.ts` | `cn()` utility combining `clsx` and Tailwind class conflict resolution. |
| `types/navigation.ts` | Subject, sidebar-item, group, and subject-configuration types. |
| `types/tutorial.ts` | Breadcrumb, lesson metadata, lesson navigation, TOC, and right-sidebar types. |
| `types/mdx.d.ts` | Adds the named `metadata` export type to `.mdx` modules. |
| `content/tutorials/python/02-introduction.mdx` | Python overview content and lesson metadata. |
| `content/tutorials/python/04-installation.mdx` | Python installation instructions and lesson metadata. |
| `content/tutorials/python/06-first-program.mdx` | First-program walkthrough and lesson metadata. |
| `content/tutorials/python/08-syntax.mdx` | Python syntax lesson and lesson metadata. |
| `content/tutorials/python/52-scope-of-variables.mdx` | Local, global, and nonlocal variable scope. |
| `content/tutorials/python/68-match.mdx` | Python pattern matching with `match` statements. |
| `mdx-components.tsx` | Shared MDX element renderers for headings, paragraphs, and blockquotes. |

### Tooling and static files

| File | Responsibility |
|---|---|
| `package.json` | Scripts and runtime/development dependencies. Main scripts are `pnpm dev`, `pnpm lint`, and `pnpm build`. |
| `pnpm-lock.yaml` | Locked dependency graph for pnpm. |
| `pnpm-workspace.yaml` | pnpm workspace settings, including native build allowances. |
| `next.config.ts` | MDX setup, page extensions, GFM plugin, and Next.js feature configuration. |
| `tsconfig.json` | Strict TypeScript configuration and `@/*` root alias. |
| `eslint.config.mjs` | ESLint Next.js Core Web Vitals and TypeScript configuration. |
| `components.json` | shadcn/ui generator settings and aliases. |
| `next-env.d.ts` | Next.js-generated type references; do not edit manually. |
| `AGENTS.md` | Workspace-specific agent guidance, including the requirement to consult installed Next.js docs before code changes. |
| `README.md` | Project overview, architecture notes, development commands, and subject-introduction guidance. |
| `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg` | Static starter assets; not part of current page rendering. |

`tsconfig.tsbuildinfo` and `.next/` are generated build/development artifacts,
not application source files.

## 7. Styling and responsive behavior

The stylesheet is global and organized in broad regions:

1. Base variables, browser defaults, focus styling, and dashboard-preview
   classes.
2. Learning-site theme variables, header/navigation, workspace columns,
   sidebars, article typography, examples, and lesson controls.
3. Home-page hero and learning-path card styles.
4. Breakpoint rules that collapse the three-column tutorial workspace,
   introduce mobile disclosures, adjust navigation, and resize article content.

Tailwind CSS v4 is imported at the top of `app/globals.css`. Some components use
utility classes, while most site layouts use named CSS classes. The learning
shell defines its own color variables and dark-theme overrides under
`html[data-theme="dark"]`.

## 8. Current implementation limits

- The registered subject catalog currently contains only HTML and Python,
  despite the wider `SubjectSlug` union.
- HTML has one authored React introduction. Python has four MDX lessons.
- Most navigation entries are placeholders and render as disabled controls.
- The learner-site primary navigation list is empty; header actions and the
  theme toggle are not currently exposed in the header.
- The dashboard is static sample UI in `app/dashboard.tsx`; its buttons are
  disabled, its data is hard-coded, and no `/dashboard` route currently points
  to it.
- Lesson MDX metadata is typed at the module boundary but is not runtime
  validated.
- No application test files or backend service were present in the inspected
  source tree.

## 9. Extension points

- **Add a subject:** add the slug to `SubjectSlug`, define its `SubjectConfig`,
  register it in `subjects`, and add introduction content if available.
- **Add an MDX lesson:** add a URL-bearing sidebar item with the matching slug,
  create the corresponding content file, and include the five required
  metadata properties at the top. Set `contentFile` to the content filename
  without its `.mdx` extension when it differs from the URL slug.
- **Add a nested menu:** use the `children` branch of `SidebarLinkItem`; the
  recursive sidebar and lesson traversal helpers already support it.
- **Add HTML lesson navigation:** update `htmlNavigation`; the subject registry
  automatically exposes the subject to the technology bar and home cards.
- **Add lesson-specific side content:** provide `rightSidebar` on the subject
  configuration, or extend the lesson content model if the data needs to vary
  per lesson.
