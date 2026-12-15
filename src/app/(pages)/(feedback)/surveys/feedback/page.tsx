"use client";
import { ComponentProps, ReactHTMLElement, useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(
        "https://forms-zero.jackson.md/api/forms/rycell-games-feedback/submissions",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="w-full grow p-10 flex flex-col justify-center items-center">
      <form
        className="bg-main-700 p-10 flex flex-col w-300 max-w-full mx-10"
        onSubmit={handleSubmit}
      >
        <h1>Rycell Games Feedback</h1>
        <p className="mb-4 my-2 max-w-150 text-main-400">
          Have any suggestions or something is wrong with Rycell Games? Shoot us
          a message through the feedback form.
        </p>
        <input
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <textarea
          placeholder="Your Message"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        />
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Submit"}
        </button>
        {status === "success" && <p>Message sent successfully!</p>}
        {status === "error" && <p>Error sending message. Please try again.</p>}
      </form>
    </div>
  );
}

function TextInputField({ ...props }: React.HTMLAttributes<HTMLInputElement>) {
  return (
    <input
        className="w-full min-h-20 bg-main-600"
    />
  );
}
