import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feedback Survey | Rycell Games",
  description:
    "Share feedback, game requests, bug reports, and suggestions for Rycell Games.",
  openGraph: {
    title: "Rycell Games Feedback Survey",
    description:
      "Help improve Rycell Games by sharing your experience and suggestions.",
    url: "https://rycellgames.github.io/surveys/feedback",
    siteName: "Rycell Games",
    type: "website",
    images: [
      {
        url: "https://rycellgames.github.io/static/images/brand/logo.png",
        width: 512,
        height: 512,
        alt: "Rycell Games logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Rycell Games Feedback Survey",
    description:
      "Help improve Rycell Games by sharing your experience and suggestions.",
    images: [
      "https://rycellgames.github.io/static/images/brand/logo.png",
    ],
  },
};

export default function FeedbackLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
