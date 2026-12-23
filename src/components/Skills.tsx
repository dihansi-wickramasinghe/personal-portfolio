import {
  Code2,
  PanelsTopLeft,
  Server,
  Database,
  Wrench,
  Users,
  Cloud,
  BookOpen,
  Send,
  CreditCard,
  MapPin,
  GitBranch,
  Globe,
  ShieldCheck,
  Lightbulb,
} from "lucide-react";

const skillGroups = [
  {
    icon: Code2,
    title: "Programming Languages",
    description: "Core languages for software engineering and problem solving.",
    skills: [
      { name: "Java", icon: Code2 },
      { name: "C#", icon: Code2 },
      { name: "Python", icon: Code2 },
      { name: "PHP", icon: Code2 },
      { name: "JavaScript", icon: Code2 },
      { name: "TypeScript", icon: Code2 },
    ],
  },
  {
    icon: PanelsTopLeft,
    title: "Frontend Development",
    description: "Building responsive and modern user interfaces.",
    skills: [
      { name: "React.js", icon: PanelsTopLeft },
      { name: "Next.js", icon: Globe },
      { name: "HTML5", icon: Code2 },
      { name: "CSS3", icon: Code2 },
      { name: "Tailwind CSS", icon: PanelsTopLeft },
    ],
  },
  {
    icon: Server,
    title: "Backend Development",
    description: "Server-side logic, APIs and application architecture.",
    skills: [
      { name: "ASP.NET Core Web API", icon: Server },
      { name: "Django", icon: ShieldCheck },
      { name: "Spring Boot", icon: Server },
      { name: "Java Servlets", icon: Code2 },
      { name: "REST APIs", icon: Globe },
    ],
  },
  {
    icon: Database,
    title: "Databases",
    description: "Relational data modeling, queries and data management.",
    skills: [
      { name: "PostgreSQL", icon: Database },
      { name: "MySQL", icon: Database },
      { name: "SQL", icon: Database },
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Technologies",
    description: "Development tools, integrations and collaborative workflows.",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Code2 },
      { name: "Jira", icon: Wrench },
      { name: "Azure Blob Storage", icon: Cloud },
      { name: "Swagger", icon: BookOpen },
      { name: "Postman", icon: Send },
      { name: "Stripe", icon: CreditCard },
      { name: "Google Maps", icon: MapPin },
    ],
  },
  {
    icon: Users,
    title: "Soft Skills",
    description: "Professional skills for effective teamwork and collaboration.",
    skills: [
      { name: "Problem Solving", icon: Lightbulb },
      { name: "Teamwork", icon: Users },
      { name: "Communication", icon: Globe },
      { name: "Adaptability", icon: ShieldCheck },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="w-full bg-[#11111B] py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
            What I work with
          </p>

          <h2 className="text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
            My <span className="gradient-text">Skills</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#8B5CF6]" />

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#9292A8]">
            Technologies and tools I have worked with through academic,
            collaborative, and personal projects.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.title}
                className="glass group rounded-2xl border border-white/10 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#8B5CF6]/50 sm:p-8"
              >
                {/* Category Icon and Title */}
                <div className="mb-7 flex flex-col items-center gap-4 text-center">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/20 bg-[#8B5CF6]/10 text-[#A78BFA] transition group-hover:bg-[#8B5CF6]/20">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-[#F8FAFC]">
                    {group.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="mb-6 text-center text-sm leading-7 text-[#9292A8]">
                  {group.description}
                </p>

                {/* Centered Individual Skills */}
                <div className="flex flex-wrap justify-center gap-2.5">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#A78BFA]/15 bg-[#8B5CF6]/5 px-3.5 py-2.5 text-center text-sm font-semibold text-[#DCE3F0] transition-all duration-300 hover:border-[#8B5CF6]/50 hover:bg-[#8B5CF6]/15 hover:text-[#C4B5FD]"
                      >
                        <SkillIcon
                          size={15}
                          strokeWidth={1.8}
                          className="shrink-0 text-[#A78BFA]"
                        />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}