
import { ArrowUpRight } from "lucide-react";

interface ProjectLink {
  label: string;
  url: string;
  type?: "demo";
}

interface Project {
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  description: string;
  technologies: string[];
  links: ProjectLink[];
}

const projects: Project[] = [
  {
    number: "01",
    title: "Rental Car Management System",
    subtitle: "Shan Enterprises",
    category: "Full-Stack Web Application",
    status: "Completed",
    description:
      "A full-stack vehicle rental platform designed to streamline rental operations through vehicle management, online bookings, driver management, payment processing, and customer reviews. It also features AI-based vehicle recommendations to enhance the rental experience.",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "ASP.NET Core Web API",
      "PostgreSQL",
      "Python",
      "Azure",
      "Swagger",
      "Git",
    ],
    links: [
      {
        label: "Backend",
        url: "https://github.com/SandunPushpika/ShanEnterprises-Backend",
      },
      {
        label: "Customer Frontend",
        url: "https://github.com/SandunPushpika/ShanEnterprises-Customer",
      },
      {
        label: "Admin Frontend",
        url: "https://github.com/SandunPushpika/ShanEnterprises-Admin",
      },
    ],
  },

  {
    number: "02",
    title: "EventSphere",
    subtitle: "Club & Event Organizer",
    category: "Full-Stack Web Application",
    status: "Completed",
    description:
      "A web-based platform for managing university clubs and events, featuring club creation, membership management, event publishing, online bookings, and role-based access control. It also integrates QR code-based attendee check-in and Google Maps for event locations.",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Java Servlets",
      "PostgreSQL",
      "Azure Blob Storage",
      "Stripe",
      "Google Maps API",
      "Git",
      "GitHub",
    ],
    links: [
      {
        label: "Backend",
        url: "https://github.com/SandunPushpika/EventsphereBackend",
      },
      {
        label: "Customer Frontend",
        url: "https://github.com/SandunPushpika/eventsphere",
      },
      {
        label: "Admin Frontend",
        url: "https://github.com/VishwaNirmani/EventsphereSuperAdmin",
      },
    ],
  },

  {
    number: "03",
    title: "Curvex",
    subtitle: "Smart Road Curve Alert System",
    category: "IoT / Embedded Systems",
    status: "Completed",
    description:
      "An Arduino-based road safety system that detects approaching vehicles at blind curves using ultrasonic sensors. It provides three-level LED warnings and real-time distance readings through an LCD to alert drivers of potential collision risks.",
    technologies: [
      "Arduino Uno",
      "HC-SR04 Ultrasonic Sensors",
      "16×2 LCD",
      "I2C Module",
      "LED Indicators",
      "Arduino IDE",
    ],
    links: [
      {
        label: "Watch Demo",
        url: "https://youtu.be/TqaavcSWQ_Y?si=HZdX_Vm54XIWtAdh",
        type: "demo",
      },
    ],
  },

  {
    number: "04",
    title: "Mahinda Pharmacy",
    subtitle: "Online Pharmacy E-Commerce System",
    category: "Full-Stack Web Application",
    status: "Ongoing",
    description:
      "A full-stack online pharmacy platform currently under development, featuring product browsing, shopping cart management, checkout, order placement, and order history. The system includes separate customer and admin interfaces with backend services for cart, order, and payment management.",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "ASP.NET Core Web API",
      "PostgreSQL",
    ],
    links: [
      {
        label: "Customer Frontend",
        url: "https://github.com/Tharusha5678/Mahinda-Pharmacy-Customer",
      },
      {
        label: "Admin Frontend",
        url: "https://github.com/Tharusha5678/Mahinda-Pharmacy-Admin",
      },
      {
        label: "Backend",
        url: "https://github.com/Tharusha5678/Mahinda-Pharmacy-Backend",
      },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#151522] py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
            What I've built
          </p>

          <h2 className="text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#8B5CF6]" />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#9292A8]">
            A selection of academic and collaborative projects that reflect
            my development experience and problem-solving skills.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-7 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group glass flex h-full flex-col rounded-2xl border border-white/10 p-7 transition duration-300 hover:-translate-y-2 hover:border-[#8B5CF6]/50 sm:p-9"
            >
              {/* Project Number and Status */}
              <div className="mb-7 flex items-center justify-between">
                <span className="text-4xl font-bold text-[#8B5CF6]/40">
                  {project.number}
                </span>

                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    project.status === "Ongoing"
                      ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                      : "border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#C4B5FD]"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              {/* Project Details */}
              <p className="mb-2 text-sm font-medium text-[#A78BFA]">
                {project.category}
              </p>

              <h3 className="mb-1 text-2xl font-bold text-[#F8FAFC] transition group-hover:text-[#C4B5FD]">
                {project.title}
              </h3>

              <p className="mb-4 text-sm font-medium text-[#A78BFA]">
                {project.subtitle}
              </p>

              <p className="mb-7 text-justify text-sm leading-7 text-[#9292A8]">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mb-7">
                <h4 className="mb-3 text-sm font-semibold text-[#DCE3F0]">
                  Technologies & Tools
                </h4>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-[#8B5CF6]/15 bg-[#8B5CF6]/10 px-3 py-1.5 text-xs font-medium text-[#C4B5FD] transition hover:border-[#8B5CF6]/40 hover:bg-[#8B5CF6]/20"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Links */}
              <div className="mt-auto border-t border-white/10 pt-6">
                <h4 className="mb-4 text-sm font-semibold text-[#DCE3F0]">
                  {project.links.some((link) => link.type === "demo")
                    ? "Project Demo"
                    : "GitHub Repositories"}
                </h4>

                <div className="flex flex-wrap gap-x-6 gap-y-4">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label} - ${project.title}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#A78BFA] transition hover:text-[#D8B4FE]"
                    >
                      {link.label}
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
