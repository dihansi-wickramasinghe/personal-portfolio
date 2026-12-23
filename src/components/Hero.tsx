import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Sparkles,
  Mail,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  const email = "dihansiwickramasinghe@gmail.com";
  const whatsapp = "94703508610";

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#11111B] px-6 pb-16 pt-28 sm:px-10 lg:px-16"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-violet-500/10 blur-[130px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-20">

        {/* Left Content */}
        <div className="order-2 text-center lg:order-1 lg:text-left">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            <Sparkles size={15} />
            Welcome to my portfolio
          </div>

          {/* Heading */}
          <h1 className="font-bold tracking-tight text-white">

            <span className="block text-3xl sm:text-4xl md:text-5xl">
              Hi, I'm
            </span>

            <span className="mt-2 block bg-gradient-to-r from-purple-400 via-violet-300 to-purple-400 bg-clip-text text-5xl leading-tight text-transparent sm:text-6xl md:text-7xl xl:text-8xl">
              Dihansi
            </span>

            <span className="block text-3xl leading-tight sm:text-4xl md:text-5xl">
              Wickramasinghe
            </span>

          </h1>

          {/* Role */}
          <h2 className="mt-6 text-xl font-medium text-gray-300 sm:text-2xl">
            Aspiring Software Engineer
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg lg:mx-0 text-justify">
            I'm a Computer Science and Technology undergraduate passionate
            about building modern web applications and exploring innovative
            technologies. I enjoy turning ideas into practical solutions
            through clean code, creativity, and continuous learning.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap lg:justify-start">

            <Link
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 font-medium text-white shadow-lg shadow-purple-600/20 transition duration-300 hover:-translate-y-1 hover:bg-purple-500"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 font-medium text-gray-200 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/10"
            >
              Get In Touch
              <ArrowUpRight size={18} />
            </Link>

            <a
              href="/Dihansi-Wickramasinghe-CV.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-400/30 bg-purple-500/10 px-7 py-3.5 font-medium text-purple-300 transition duration-300 hover:-translate-y-1 hover:bg-purple-500/20"
            >
              Download CV
              <Download size={18} />
            </a>

          </div>

          {/* Social & Contact Icons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">

            <span className="mr-1 text-sm text-gray-500">
              Connect with me
            </span>

            {/* GitHub */}
            <Link
              href="https://github.com/dihansi-wickramasinghe"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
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
              className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.01 18.75H5.03V9.17h2.98v9.58ZM6.52 7.86a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.23 10.89h-2.98v-4.66c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.74H9.45V9.17h2.86v1.31h.04c.4-.75 1.37-1.55 2.82-1.55 3.01 0 3.58 1.98 3.58 4.56v5.26Z" />
              </svg>
            </Link>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact me on WhatsApp"
              className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
            >
              <FaWhatsapp size={19} />
            </a>

            {/* Gmail */}
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send me an email"
              className="rounded-lg border border-white/10 bg-white/[0.03] p-3 text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-purple-300"
            >
              <Mail size={19} />
            </a>

          </div>
        </div>

        {/* Profile Image */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative">

            <div className="absolute -inset-5 rounded-full bg-gradient-to-br from-purple-500/20 to-violet-500/10 blur-2xl" />

            <div className="relative h-[270px] w-[270px] rounded-full bg-gradient-to-br from-purple-400 via-violet-500 to-purple-700 p-[3px] shadow-2xl shadow-purple-500/20 sm:h-[340px] sm:w-[340px] lg:h-[410px] lg:w-[410px]">

              <div className="relative h-full w-full overflow-hidden rounded-full border-[6px] border-[#11111B] bg-[#1C1C2B]">
                <Image
                  src="/profile.jpg"
                  alt="Dihansi Wickramasinghe"
                  fill
                  priority
                  sizes="(max-width: 640px) 270px, (max-width: 1024px) 340px, 410px"
                  className="object-cover object-center"
                />
              </div>

            </div>

            {/* Floating Badge */}
            <div className="absolute -right-5 top-8 flex items-center gap-2 rounded-xl border border-purple-400/20 bg-[#1C1C2B]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-10">
              <Sparkles size={17} className="text-purple-400" />
              <span className="text-sm font-medium text-gray-200">
                Building & Learning
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <Link
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-gray-500 transition-colors hover:text-purple-400 md:flex"
      >
        <span className="text-xs tracking-widest">
          SCROLL TO EXPLORE
        </span>
        <ArrowDown size={18} className="animate-bounce" />
      </Link>

    </section>
  );
}