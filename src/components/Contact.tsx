
"use client";

import {
  Mail,
  Phone,
  Send,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const email = "dihansiwickramasinghe@gmail.com";

const contactDetails = [
  {
    title: "Phone",
    value: "+94 70 695 8110",
    href: "tel:+94 70 695 8110",
    icon: <Phone size={21} />,
  },
  {
    title: "Email",
    value: email,
    href: `mailto:${email}`,
    icon: <Mail size={21} />,
  },
  {
    title: "GitHub",
    value: "dihansi-wickramasinghe",
    href: "https://github.com/dihansi-wickramasinghe",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[21px] w-[21px]"
        aria-hidden="true"
      >
        <path d="M12 .5a12 12 0 0 0-3.794 23.386c.6.111.82-.26.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.73.082-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.3 1.23a11.49 11.49 0 0 1 6.007 0c2.29-1.553 3.296-1.23 3.296-1.23.655 1.652.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.221 0 4.61-2.807 5.625-5.48 5.921.43.372.815 1.103.815 2.222v3.293c0 .32.216.694.825.576A12 12 0 0 0 12 .5z" />
      </svg>
    ),
  },
  {
    title: "LinkedIn",
    value: "Dihansi Wickramasinghe",
    href: "https://www.linkedin.com/in/dihansi-wickramasinghe-55ba1a341",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-[21px] w-[21px]"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = formData.get("name");
    const senderEmail = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const body = `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`;

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
      String(subject)
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#11111B] px-6 py-24 sm:px-10 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-[0.25em] text-purple-400">
            Contact Me
          </span>

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            I'm Here to <span className="gradient-text">Chat</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Have a question, an opportunity, or just want to connect?
            Feel free to send me a message. I'd love to hear from you!
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-5">

          {/* Contact Form */}
          <div className="glass rounded-2xl border border-white/10 p-7 sm:p-9 lg:col-span-3">
            <h3 className="mb-7 text-2xl font-semibold text-white">
              Send Me a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Name <span className="text-purple-400">*</span>
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-white/10 bg-[#11111B] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Your Email <span className="text-purple-400">*</span>
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-white/10 bg-[#11111B] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Subject <span className="text-purple-400">*</span>
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="Enter the subject"
                  className="w-full rounded-xl border border-white/10 bg-[#11111B] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Message <span className="text-purple-400">*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#11111B] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400"
                />
              </div>

              <button
                type="submit"
                className="purple-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/20 sm:w-auto"
              >
                <Send size={18} />
                Send Message
                <ArrowUpRight size={18} />
              </button>

            </form>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col gap-6 lg:col-span-2">

            <div className="glass flex-1 rounded-2xl border border-white/10 p-7 sm:p-9">
              <h3 className="mb-3 text-2xl font-semibold text-white">
                Contact Information
              </h3>

              <p className="mb-8 text-sm leading-7 text-gray-400">
                Feel free to reach out through any of the following
                platforms. I'm always happy to connect!
              </p>

              <div className="space-y-7">
                {contactDetails.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target={
                      item.title === "GitHub" ||
                      item.title === "LinkedIn"
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.title === "GitHub" ||
                      item.title === "LinkedIn"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400 transition group-hover:bg-purple-500/20">
                      {item.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="mb-1 text-sm font-semibold text-white">
                        {item.title}
                      </h4>

                      <p className="break-all text-sm text-gray-400 transition group-hover:text-purple-300">
                        {item.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-purple-400"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-9 border-t border-white/10 pt-7">
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin size={20} className="text-purple-400" />
                  <span className="text-sm">
                    Ratnapura, Sri Lanka
                  </span>
                </div>
              </div>
            </div>

            {/* Internship Opportunity */}
            <div className="rounded-2xl border border-purple-400/20 bg-purple-500/[0.06] p-7">
              <h3 className="mb-2 text-lg font-semibold text-white">
                Looking for Opportunities?
              </h3>

              <p className="text-sm leading-7 text-gray-400">
                I'm currently seeking Software Engineering Internship
                opportunities where I can learn, contribute, and grow
                as a developer.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
