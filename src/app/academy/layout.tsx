import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Silan Academy | 2D Visual DSA, Algorithms & Interview Prep",
  description:
    "Interactive 2D Data Structures and Algorithms visualizer covering 16 core interview topics—Arrays, HashMap, Heap, Trie, Trees, Graphs, Sliding Window, Backtracking, and DP—with classic questions in Java, Python, C++ & TypeScript.",
  keywords: [
    "2D DSA Visualizer",
    "Data Structures and Algorithms Visual",
    "Coding Interview Preparation",
    "Silan Academy",
    "Two Sum HashMap 2D",
    "Binary Search Visualization",
    "Dynamic Programming 2D",
  ],
  alternates: {
    canonical: "/academy",
  },
  openGraph: {
    title: "Silan Academy | 2D Visual DSA, Algorithms & Interview Prep",
    description:
      "Learn all 16 core Data Structures & Algorithms visually in 2D with step-by-step code traces, edge cases, and interviewer follow-ups.",
    url: "https://www.silansoftware.com/academy",
    type: "website",
  },
};

export default function AcademyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
