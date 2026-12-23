import { ArrowUp, Mail } from "lucide-react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

const email = "dihansiwickramasinghe@gmail.com";
const whatsapp = "94703508610";

const iconClass =
  "flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#11111B] py-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 px-4 sm:px-6 lg:flex-row lg:px-8">

        {/* Logo */}
        <a
          href="#home"
          aria-label="Back to home"
          className="text-2xl font-bold tracking-tight text-[#F8FAFC]"
        >
          Dihansi W<span className="text-[#8B5CF6]">.</span>
        </a>

        {/* Copyright */}
        <p className="text-center text-sm text-[#9292A8]">
          © 2026 Dihansi Wickramasinghe. All rights reserved.
        </p>

        {/* Social Links & Back to Top */}
        <div className="flex items-center gap-3">

          {/* GitHub */}
          <Link
            href="https://github.com/dihansi-wickramasinghe"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={iconClass}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.52.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
          </Link>

          {/* LinkedIn */}
          <Link
            href="https://www.linkedin.com/in/dihansi-wickramasinghe-55ba1a341"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={iconClass}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.97V9.75h2.96v8.59ZM6.45 8.58a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm11.89 9.76h-2.95v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.08-1.6 2.21v4.25H9.45V9.75h2.83v1.17h.04c.39-.74 1.36-1.51 2.8-1.51 2.99 0 3.54 1.97 3.54 4.53v4.4Z" />
            </svg>
          </Link>

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact me on WhatsApp"
            className={iconClass}
          >
            <FaWhatsapp size={19} />
          </a>

                    {/* Gmail */}
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Send me an email"
            className={iconClass}
          >
            <Mail size={19} />
          </a>

          {/* Back to Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#A78BFA] transition hover:border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white"
          >
            <ArrowUp size={18} />
          </a>

        </div>
      </div>
    </footer>
  );
}