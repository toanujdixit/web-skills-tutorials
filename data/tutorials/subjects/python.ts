import type { SubjectConfig, SidebarGroup } from "@/types/navigation";

export const pythonNavigation: SidebarGroup[] = [
  {
    title: "Getting Started",
    items: [
      { label: "Introduction", href: "/python/introduction", slug: "introduction", contentFile: "02-introduction" },
      { label: "Installation", href: "/python/installation", slug: "installation", contentFile: "04-installation" },
      { label: "First Program", href: "/python/first-program", slug: "first-program", contentFile: "06-first-program" },
      { label: "Syntax & Indentation", href: "/python/syntax", slug: "syntax", contentFile: "08-syntax" },
    ],
  },
  {
    title: "Basics",
    items: [
      { label: "Variables", href: "/python/variables", slug: "variables", contentFile: "10-variables" },
      { label: "Data Types", href: "/python/data-types", slug: "data-types", contentFile: "12-data-types" },
      { label: "Type Casting", href: "/python/casting", slug: "casting", contentFile: "14-casting" },
      { label: "User Input", href: "/python/user-input", slug: "user-input", contentFile: "16-user-input" },
      { label: "Operators", href: "/python/operators", slug: "operators", contentFile: "18-operators" },
      { label: "Strings", href: "/python/strings", slug: "strings", contentFile: "20-strings" },
      { label: "String Formatting", href: "/python/string-formatting", slug: "string-formatting", contentFile: "22-string-formatting" },
    ],
  },
  {
    title: "Decisions and Loops",
    items: [
      { label: "For Loops", href: "/python/for-loops", slug: "for-loops", contentFile: "24-for-loops" },
      { label: "While Loops", href: "/python/while-loops", slug: "while-loops", contentFile: "26-while-loops" },
      { label: "Conditions",  href: "/python/conditional", slug: "conditional",contentFile: "28-conditional"},
      { label: "Range", href: "/python/range", slug: "range", contentFile: "28-range", comingSoon: true },
      { label: "Break", href: "/python/break", slug: "break", contentFile: "30-break", comingSoon: true },
      { label: "Continue", href: "/python/continue", slug: "continue", contentFile: "32-continue", comingSoon: true },
    ],
  },
  {
    title: "Collections",
    items: [
      { label: "Lists", href: "/python/lists", slug: "lists", contentFile: "36-lists" },
      { label: "Tuples", href: "/python/tuples", slug: "tuples", contentFile: "38-tuples", comingSoon: true },
      { label: "Sets", href: "/python/sets", slug: "sets", contentFile: "40-sets", comingSoon: true },
      { label: "Dictionaries", href: "/python/dictionaries", slug: "dictionaries", contentFile: "42-dictionaries", comingSoon: true },
      { label: "Indexing and Slicing", href: "/python/indexing-and-slicing", slug: "indexing-and-slicing", contentFile: "44-indexing-and-slicing", comingSoon: true },
    ],
  },
  {
    title: "Functions",
    items: [
      { label: "Functions", href: "/python/functions", slug: "functions", contentFile: "46-functions", comingSoon: true },
      { label: "Arguments", href: "/python/arguments", slug: "arguments", contentFile: "48-arguments", comingSoon: true },
      { label: "Return Values", href: "/python/return-values", slug: "return-values", contentFile: "50-return-values", comingSoon: true },
      {
        label: "Variable Scope",
        href: "/python/scope-of-variables",
        slug: "scope-of-variables",
        contentFile: "52-scope-of-variables",
      },
    ],
  },
  {
    title: "Errors, Files and Modules",
    items: [
      { label: "Try and Except", comingSoon: true },
      { label: "Reading and Writing Files", comingSoon: true },
      { label: "Modules and Import", comingSoon: true },
      { label: "pip", comingSoon: true },
    ],
  },
  {
    title: "Mini Projects",
    items: [
      { label: "Calculator", comingSoon: true },
      { label: "Number Guessing Game", comingSoon: true },
      { label: "To-Do List", comingSoon: true },
    ],
  }/*,
  {
    title: "Intermediate",
    items: [
      { label: "Match", href: "/python/match", slug: "match", contentFile: "68-match" },
      { label: "Pass", comingSoon: true },
      { label: "Comprehensions", comingSoon: true },
      { label: "Lambda Functions", comingSoon: true },
      { label: "Recursion", comingSoon: true },
      { label: "Iterators", comingSoon: true },
      { label: "Generators", comingSoon: true },
      { label: "Object-Oriented Programming", comingSoon: true },
      { label: "Custom Exceptions", comingSoon: true },
      { label: "Working with JSON", comingSoon: true },
      { label: "Working with CSV", comingSoon: true },
      { label: "Virtual Environments", comingSoon: true },
    ],
  },*/
];

export const pythonSubject = {
  slug: "python",
  label: "Python",
  description: "Learn a versatile, readable programming language.",
  navigation: pythonNavigation,
  rightSidebar: {},
} satisfies SubjectConfig;
