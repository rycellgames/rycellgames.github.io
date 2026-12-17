"use client";

import { useState } from "react";
import Image from "next/image";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

const FEEDBACK_TOPICS = [
  "General Feedback",
  "Game Request",
  "Design & UI",
  "Bug Report",
  "Performance",
] as const;

async function getPublicIP() {
  try {
    const response = await fetch("https://api.ipify.org?format=json");
    const data = await response.json();
    console.log("User IP:", data.ip);
    return data.ip as string;
  } catch (error) {
    console.error("Error fetching IP:", error);
  }
}

getPublicIP();

const VISIT_FREQUENCIES = [
  "Daily",
  "A few times a week",
  "Occasionally",
  "Used to visit more",
] as const;

type RatingKey = "experienceRating" | "designRating" | "gameSelectionRating";

const RATING_SLIDERS: ReadonlyArray<{
  key: RatingKey;
  label: string;
  description: string;
  lowLabel: string;
  highLabel: string;
}> = [
  {
    key: "experienceRating",
    label: "Overall Experience",
    description: "How has your overall experience been on Rycell Games?",
    lowLabel: "Poor",
    highLabel: "Amazing",
  },
  {
    key: "designRating",
    label: "Site Design & Layout",
    description:
      "How would you rate the look, layout, and ease of finding games?",
    lowLabel: "Needs work",
    highLabel: "Love it",
  },
  {
    key: "gameSelectionRating",
    label: "Games & Performance",
    description:
      "How satisfied are you with the game library, loading speed, and playability?",
    lowLabel: "Frustrating",
    highLabel: "Smooth",
  },
];

const SCALE_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

type FeedbackFormData = {
  name: string;
  email: string;
  feedbackType: (typeof FEEDBACK_TOPICS)[number];
  visitFrequency: (typeof VISIT_FREQUENCIES)[number];
  experienceRating: number;
  designRating: number;
  gameSelectionRating: number;
  movedAwayOrGamesWanted: string;
  message: string;
  ip: string;
};

const INITIAL_FORM_DATA: FeedbackFormData = {
  name: "",
  email: "",
  feedbackType: "General Feedback",
  visitFrequency: "A few times a week",
  experienceRating: 5,
  designRating: 5,
  gameSelectionRating: 5,
  movedAwayOrGamesWanted: "",
  message: "",
  ip: "",
};

const INPUT_CLASS =
  "w-full bg-main-900 rounded-lg px-3.5 py-2.5 text-white placeholder-main-500 border border-main-600/30 focus:outline-none focus:border-[#6200ff] transition-colors";

export default function FeedbackSurveyPage() {
  const [formData, setFormData] = useState<FeedbackFormData>(INITIAL_FORM_DATA);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const ip = await getPublicIP();
      const submission = {
        ...formData, ip: ip || '6.7.6.7'
      }
      console.log(submission)


      const response = await fetch(
        "https://forms-zero.jackson.md/api/forms/rycell-production-form/submissions",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(submission),
        },
      );

      if (response.ok) {
        setStatus("success");
        setFormData(INITIAL_FORM_DATA);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="w-full grow p-10 not-md:p-5 flex flex-col items-center justify-center">
      <title>Feedback Survey | Rycell Games</title>
      <form
        className="bg-main-700 p-10 not-md:p-6 flex flex-col gap-8 w-full max-w-250 rounded-3xl border border-main-600/20"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-2 border-b border-main-600/25 pb-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-purple-400">
            Community Survey
          </p>
          <h1 className="flex items-center gap-3 text-4xl not-md:text-3xl font-bold text-white">
            <Image
              src="/static/images/brand/logo.png"
              alt="Rycell Games"
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-xl"
            />
            <span>
              <span className="text-[#6200ff]">RYCELL</span> GAMES Feedback
            </span>
          </h1>
          <p className="max-w-175 text-main-400">
            Have suggestions, spotted a bug, or want to tell us how we can make
            Rycell Games better? Fill out the quick survey below — every
            response helps us improve.
          </p>
        </div>

        <section className="flex flex-col gap-4">
          <div>
            <h2 className="text-xl font-semibold text-main-100">About You</h2>
            <p className="text-sm text-main-400">
              Optional details in case you&apos;d like us to follow up.
            </p>
          </div>

          <div className="grid grid-cols-2 not-md:grid-cols-1 gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="feedback-name"
                className="text-sm font-medium text-main-200"
              >
                Name or Username
              </label>
              <input
                id="feedback-name"
                type="text"
                placeholder="Your name or nickname (optional)"
                className={INPUT_CLASS}
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="feedback-email"
                className="text-sm font-medium text-main-200"
              >
                Email Address
              </label>
              <input
                id="feedback-email"
                type="email"
                placeholder="you@example.com (optional)"
                className={INPUT_CLASS}
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-2 not-md:grid-cols-1 gap-4 pt-1">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-main-200">
                What is this feedback mainly about?
              </label>
              <div className="flex flex-wrap gap-2">
                {FEEDBACK_TOPICS.map((topic) => {
                  const selected = formData.feedbackType === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, feedbackType: topic })
                      }
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#6200ff] text-white font-medium"
                          : "bg-main-900 text-main-300 hover:bg-main-800 border border-main-600/25"
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="visit-frequency"
                className="text-sm font-medium text-main-200"
              >
                How often do you play on Rycell Games?
              </label>
              <select
                id="visit-frequency"
                className={INPUT_CLASS}
                value={formData.visitFrequency}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    visitFrequency: e.target
                      .value as FeedbackFormData["visitFrequency"],
                  })
                }
              >
                {VISIT_FREQUENCIES.map((freq) => (
                  <option
                    key={freq}
                    value={freq}
                    className="bg-main-900 text-white"
                  >
                    {freq}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div>
            <h2 className="text-xl font-semibold text-main-100">
              Rate Your Experience
            </h2>
            <p className="text-sm text-main-400">
              Use the 1–10 sliders below to rate how Rycell Games feels to you.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {RATING_SLIDERS.map((slider) => (
              <RatingSlider
                key={slider.key}
                id={slider.key}
                label={slider.label}
                description={slider.description}
                lowLabel={slider.lowLabel}
                highLabel={slider.highLabel}
                value={formData[slider.key]}
                onChange={(val) =>
                  setFormData({ ...formData, [slider.key]: val })
                }
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-5">
          <div>
            <h2 className="text-xl font-semibold text-main-100">
              Tell Us More
            </h2>
            <p className="text-sm text-main-400">
              Share game requests, why you switched sites, or anything else on
              your mind.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="moved-away-box"
              className="text-sm font-medium text-main-100"
            >
              If you moved away from Rycell Games, where did you move to and
              why? If there are any games you want, put it in this box.
            </label>
            <textarea
              id="moved-away-box"
              rows={4}
              placeholder="Let us know where you went, why you left, or drop the names of any games you want us to add..."
              className={`${INPUT_CLASS} resize-y min-h-28`}
              value={formData.movedAwayOrGamesWanted}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  movedAwayOrGamesWanted: e.target.value,
                })
              }
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="feedback-message"
              className="text-sm font-medium text-main-200"
            >
              Additional Feedback, Bugs, or Suggestions
            </label>
            <textarea
              id="feedback-message"
              rows={4}
              placeholder="Anything else you'd like to share about the site, features, or broken games..."
              className={`${INPUT_CLASS} resize-y min-h-28`}
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            />
          </div>
        </section>

        {status === "success" && (
          <div className="flex items-center gap-3 rounded-xl p-4 text-sm bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>
              Thanks for your feedback! Your response has been submitted.
            </span>
          </div>
        )}

        {status === "error" && (
          <div className="flex items-center gap-3 rounded-xl p-4 text-sm bg-red-950/60 text-red-300 border border-red-500/30">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>Error sending feedback. Please try again in a moment.</span>
          </div>
        )}

        <div className="flex flex-row not-md:flex-col items-center not-md:items-stretch justify-between gap-4 pt-2 border-t border-main-600/25">
          <p className="text-sm text-main-400">
            By submitting this form, you agree to the Rycell Games's <a className="font-bold" target="_blank" href="/privacy">Privacy Policy</a>
          </p>
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#6200ff] hover:bg-[#731aff] text-white font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
            <span>
              {status === "sending" ? "Sending..." : "Submit Feedback"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}

type RatingSliderProps = {
  id: string;
  label: string;
  description: string;
  lowLabel: string;
  highLabel: string;
  value: number;
  onChange: (value: number) => void;
};

function RatingSlider({
  id,
  label,
  description,
  lowLabel,
  highLabel,
  value,
  onChange,
}: RatingSliderProps) {
  return (
    <div className="bg-main-900 rounded-2xl p-5 border border-main-600/20 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <label htmlFor={id} className="text-base font-medium text-main-100">
            {label}
          </label>
          <p className="text-sm text-main-400">{description}</p>
        </div>
        <span className="shrink-0 px-3 py-1 rounded-lg bg-[#6200ff]/20 border border-[#6200ff]/50 text-purple-300 font-semibold text-sm tabular-nums">
          {value} / 10
        </span>
      </div>

      <input
        id={id}
        type="range"
        min={1}
        max={10}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#6200ff] cursor-pointer h-2 bg-main-700 rounded-lg"
      />

      <div className="grid grid-cols-10 gap-1">
        {SCALE_VALUES.map((num) => {
          const active = value === num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onChange(num)}
              aria-label={`${label}: ${num} out of 10`}
              className={`py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[#6200ff] text-white"
                  : "text-main-400 hover:bg-main-800 hover:text-main-200"
              }`}
            >
              {num}
            </button>
          );
        })}
      </div>

      <div className="flex justify-between text-xs text-main-500">
        <span>1 — {lowLabel}</span>
        <span>10 — {highLabel}</span>
      </div>
    </div>
  );
}
