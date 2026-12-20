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
      { label: "Range", href: "/python/range", slug: "range", contentFile: "30-range"},
      { label: "Break & Continue", href: "/python/break-continue", slug: "break-continue", contentFile: "32-break-continue" },
    ],
  },
  {
    title: "Collections",
    items: [
      { label: "Lists", href: "/python/lists", slug: "lists", contentFile: "36-lists" },
      { label: "Lists Operations", href: "/python/lists-operations", slug: "lists-operations", contentFile: "36-lists-operations" },
      { label: "Tuples", href: "/python/tuples", slug: "tuples", contentFile: "38-tuples"},
      { label: "Tuples Operations", href: "/python/tuples-operations", slug: "tuples-operations", contentFile: "38-tuples-operations"},
      { label: "Sets", href: "/python/sets", slug: "sets", contentFile: "40-sets" },
      { label: "Sets Operations", href: "/python/sets-operations", slug: "sets-operations", contentFile: "41-sets-operations" },
      { label: "Dictionaries", href: "/python/dictionaries", slug: "dictionaries", contentFile: "42-dictionaries" },
      { label: "Dictionaries Operations", href: "/python/dictionaries-operations", slug: "dictionaries-operations", contentFile: "42-dictionaries-operations"},
    ],
  },
  {
    title: "Functions",
    items: [
      { label: "Functions", href: "/python/functions", slug: "functions", contentFile: "46-functions" },
      { label: "Function Scope", href: "/python/function-scope", slug: "function-scope", contentFile: "48-function-scope"},
      { label: "Decorators", href: "/python/decorators", slug: "decorators", contentFile: "50-decorators" },
      { label: "Lambda-Functions", href: "/python/lambda-functions", slug:"lambda-functions", contentFile:"51-lambda-functions"},
      { label: "scope-of-variables", href: "/python/scope-of-variables", slug:"scope-of-variables", contentFile:"52-scope-of-variables" },
      { label: "Recursion", href: "/python/recursion", slug:"recursion", contentFile:"54-recursion" },
      { label: "generators", href: "/python/generators", slug:"generators", contentFile:"56-generators"},
      { label: "code-challenges", href: "/python/code-challenges", slug:"code-challenges", contentFile:"58-code-challenges" }
      
    ],
  },
  {
    title: "Errors, Files and Modules",
    items: [
      { label: "Try and Except", href: "/python/try-and-except", slug: "try-and-except", contentFile: "72-try-except" },
      { label: "Reading and Writing Files", href: "/python/reading-and-writing-files", slug: "reading-and-writing-files", contentFile: "76-reading-and-writing-files" },
      { label: "Modules and Import", href: "/python/modules-and-import", slug: "modules-and-import", contentFile: "74-modules-and-import" },
      { label: "pip", href: "/python/pip", slug: "pip", contentFile: "78-pip"},
    ],
  },
  {
    title: "Mini Projects",
    items: [
      { label: "Calculator", href: "/python/calculator", slug: "calculator", contentFile: "1002-calculator"  },
      { label: "Number Guessing Game", href: "/python/number-guessing-game", slug: "number-guessing-game", contentFile: "1003-number-guessing-game"},
      { label: "To-Do List", href: "/python/to-do-list", slug: "to-do-list", contentFile: "1004-to-do-list" },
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
